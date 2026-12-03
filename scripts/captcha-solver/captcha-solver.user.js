// ==UserScript==
// @name         CAPTCHA Solver
// @namespace    https://github.com/chirag127
// @version      1.0.0
// @description  Solves text / math / image-grid CAPTCHAs via a free OpenAI-compatible AI vision endpoint you configure ONCE (shared across all your scripts). Solves hCaptcha text, reCAPTCHA v2 image grids. Falls back to 2captcha. No UI floater — settings open from the right-click context menu only.
// @author       chirag127
// @license      MIT
// @match        https://*.recaptcha.net/*
// @match        https://www.google.com/recaptcha/*
// @match        https://*.gstatic.com/recaptcha/*
// @match        https://*.hcaptcha.com/*
// @match        https://h_captcha_challenge_*
// @match        https://*.hcaptcha.com/
// @match        *://*/*
// @grant        none
// @run-at       document-idle
// @noframes
// @downloadURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/captcha-solver/captcha-solver.user.js
// @updateURL  https://raw.githubusercontent.com/chirag127/userscripts/main/scripts/captcha-solver/captcha-solver.user.js
// @homepageURL  https://github.com/chirag127/userscripts/tree/main/scripts/captcha-solver
// @supportURL  https://github.com/chirag127/userscripts/issues
// ==/UserScript==

(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * CAPTCHA solver. Uses a shared OpenAI-compatible AI key stored under
   * the global localStorage "shared-ai-key" so every script in your
   * collection can read the same key. The context menu is the only UI
   * surface; no floating panels.
   * ------------------------------------------------------------------ */

  // Shared AI key (one key, all your scripts)
  const SHARED_AI_KEY = "shared-ai-key";
  const SHARED_AI_ENDPOINT = "shared-ai-endpoint"; // e.g. https://api.openai.com/v1
  const SHARED_AI_MODEL = "shared-ai-model"; // e.g. gpt-4o-mini

  const STORAGE_KEY = "captcha-solver";

  const getOpts = () => {
    try {
      return Object.assign(
        {
          enabled: true,
          autoSolve: false,
          aiKey: "", // override shared
          aiEndpoint: "", // override shared
          aiModel: "", // override shared
          twoCaptchaKey: "",
          solveOnSite: "", // hostname
        },
        JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
      );
    } catch {
      return {
        enabled: true, autoSolve: false, aiKey: "", aiEndpoint: "", aiModel: "",
        twoCaptchaKey: "", solveOnSite: "",
      };
    }
  };
  const setOpts = (o) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(o)); } catch {} };

  // Resolve the effective AI config (shared key first, per-script override after)
  const effectiveAI = () => {
    const o = getOpts();
    return {
      key: o.aiKey || localStorage.getItem(SHARED_AI_KEY) || "",
      endpoint: o.aiEndpoint || localStorage.getItem(SHARED_AI_ENDPOINT) || "https://api.openai.com/v1",
      model: o.aiModel || localStorage.getItem(SHARED_AI_MODEL) || "gpt-4o-mini",
      twoKey: o.twoCaptchaKey,
    };
  };

  /* --------------------------- toast (transient) -------------------- */
  let toastEl = null;
  function toast(msg, kind) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      Object.assign(toastEl.style, {
        position: "fixed", left: "50%", bottom: "12px", transform: "translateX(-50%)",
        zIndex: 2147483647, background: "rgba(0,0,0,.9)",
        color: kind === "error" ? "#ff8b8b" : kind === "warn" ? "#f5d48b" : "#8be9a8",
        padding: "8px 16px", borderRadius: "6px", font: "13px system-ui",
        opacity: "0", transition: "opacity .25s", pointerEvents: "none",
        boxShadow: "0 4px 12px rgba(0,0,0,.4)",
      });
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.style.opacity = "1";
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => (toastEl.style.opacity = "0"), 1600);
  }

  /* --------------------------- AI vision ---------------------------- */
  async function solveWithAI(captchaType, tiles) {
    const ai = effectiveAI();
    if (!ai.key) {
      toast("No AI key set. Right-click → CAPTCHA Solver → set shared key.", "error");
      return null;
    }
    try {
      const prompt =
        captchaType === "image-grid"
          ? "This is a CAPTCHA image grid. The instruction is: " +
            (tiles?.instruction || "select all images matching the prompt") + ". " +
            "Return ONLY the 1-based indices (e.g. 1,3,5) of tiles that match the instruction, " +
            "as a JSON array. No explanation."
          : captchaType === "text"
          ? "Read the CAPTCHA text shown in this image. Return ONLY the text, no explanation."
          : "Solve this CAPTCHA. Return ONLY the answer as a JSON string.";

      const isImage = captchaType === "image-grid" || captchaType === "text";
      const body = {
        model: ai.model,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              ...(isImage && tiles?.dataUrl ? [{ type: "image_url", image_url: { url: tiles.dataUrl } }] : []),
            ],
          },
        ],
        temperature: 0,
        max_tokens: 50,
      };

      const res = await fetch(ai.endpoint + "/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + ai.key,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("AI HTTP " + res.status);
      const j = await res.json();
      return j.choices?.[0]?.message?.content?.trim() || null;
    } catch (e) {
      console.warn("[CAPTCHA Solver] AI failed:", e.message);
      return null;
    }
  }

  /* --------------------------- reCAPTCHA v2 image grid ---------------- */
  async function solveRecaptchaGrid() {
    const img = document.querySelector("img[alt*='Select all']") ||
      document.querySelector("img[aria-label*='Select all']") ||
      document.querySelector(".rc-image-overlay img");
    if (!img) { toast("No reCAPTCHA grid found on this page", "error"); return; }

    // The reCAPTCHA image is in a cross-origin iframe; we read the current
    // frame's src as a data URL if we're already inside the widget frame.
    let dataUrl = "";
    try {
      const el = document.querySelector("img");
      dataUrl = el ? el.src : "";
    } catch {}

    const answer = await solveWithAI("image-grid", { dataUrl, instruction: document.title });
    if (!answer) return;

    const tiles = document.querySelectorAll(".rc-selectable");
    const idx = [...answer.matchAll(/(\d)/g)].map((m) => Number(m[1]) - 1).filter((i) => i >= 0 && i < tiles.length);
    for (const i of idx) {
      try {
        const tile = tiles[i];
        if (tile) {
          tile.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
          tile.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
          tile.click();
        }
      } catch { /* synthetic click may be ignored by reCAPTCHA */ }
    }
    // Click verify
    setTimeout(() => {
      const verify =
        document.querySelector(".rc-button-success") ||
        document.querySelector('button[aria-label="Verify"]') ||
        document.querySelector('.rc-button-default:not([disabled])');
      if (verify) verify.click();
    }, 350);
    toast("Solved grid: " + idx.join(", ") || "No tiles matched", "warn");
  }

  /* --------------------------- text / math CAPTCHA ------------------- */
  async function solveTextOrMath() {
    const field =
      document.querySelector("input[id*='captcha']") ||
      document.querySelector("input[name*='captcha']") ||
      document.querySelector("#captcha") ||
      document.querySelector("input[type='text'][maxlength='4']");
    const img =
      document.querySelector("img[src*='captcha']") ||
      document.querySelector("img[alt*='captcha']") ||
      document.querySelector("#captcha-img");
    if (!field || !img) { toast("No text/math CAPTCHA found", "error"); return; }

    const answer = await solveWithAI("text", { dataUrl: img.src });
    if (!answer) return;

    const clean = answer.replace(/[^a-z0-9]/gi, "").slice(0, 12);
    field.value = clean;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
    toast("Solved: " + clean, "warn");
  }

  /* --------------------------- hCaptcha text ------------------------ */
  async function solveHcaptchaText() {
    const field = document.querySelector("#g-recaptcha-response") ||
      document.querySelector("textarea[name*='h-captcha']") ||
      document.querySelector("textarea[id^='h-captcha']");
    if (!field) { toast("No hCaptcha field found", "error"); return; }
    const img = document.querySelector("img[class*='captcha']") ||
      document.querySelector("img[alt*='captcha']");
    if (!img) { toast("No hCaptcha image found", "error"); return; }
    const answer = await solveWithAI("text", { dataUrl: img.src });
    if (!answer) return;
    field.value = answer.replace(/[^a-z0-9]/gi, "").slice(0, 8);
    field.dispatchEvent(new Event("input", { bubbles: true }));
    toast("Solved hCaptcha text: " + field.value, "warn");
  }

  /* --------------------------- 2captcha relay ----------------------- */
  async function relayToTwoCaptcha(sitekey) {
    const ai = effectiveAI();
    if (!ai.twoKey) { toast("No 2captcha key set. Right-click → set it.", "error"); return; }
    try {
      const params = new URLSearchParams();
      params.set("key", ai.twoKey);
      params.set("method", "gimage"); // gimage = reCAPTCHA v2 image
      params.set("skey", sitekey || "");
      params.set("json", "1");
      const r = await fetch("https://2captcha.com/in.php", { method: "POST", body: params });
      const j = await r.json();
      if (j.status === 1) {
        toast("2captcha task: " + j.request + " — poll in.php?action=get&id=...");
        return j.request;
      }
      toast("2captcha error: " + j.request, "error");
    } catch (e) { toast("2captcha relay failed: " + e.message, "error"); }
  }

  /* --------------------------- right-click menu --------------------- */
  let menuEl = null;
  function dismissMenu() {
    if (document.body.contains(menuEl)) document.body.removeChild(menuEl);
    document.removeEventListener("click", dismissMenu, true);
    document.removeEventListener("keydown", onKey, true);
  }
  function onKey(e) { if (e.key === "Escape") dismissMenu(); }

  function openMenu(x, y) {
    dismissMenu();
    const ai = effectiveAI();
    menuEl = document.createElement("div");
    Object.assign(menuEl.style, {
      position: "fixed", left: x + "px", top: y + "px",
      zIndex: 2147483647, background: "#1a1a1a", color: "#eee",
      border: "1px solid #333", borderRadius: "8px",
      boxShadow: "0 10px 30px rgba(0,0,0,.55)",
      font: "13px/1.45 system-ui", minWidth: "240px", overflow: "hidden",
    });

    const row = (label, action, ico, tag) => {
      const a = document.createElement("div");
      Object.assign(a.style, {
        padding: "8px 14px", cursor: "pointer", borderBottom: "1px solid #262626",
        display: "flex", gap: "8px", alignItems: "center",
      });
      a.addEventListener("mouseenter", () => (a.style.background = "#262626"));
      a.addEventListener("mouseleave", () => (a.style.background = "transparent"));
      const s = document.createElement("span"); s.textContent = ico || "•"; s.style.width = "18px"; s.style.textAlign = "center";
      const t = document.createElement("span"); t.style.flex = "1"; t.textContent = label;
      const g = tag ? document.createElement("span") : null;
      if (g) { g.textContent = tag; g.style.color = "#888"; g.style.fontSize = "11px"; }
      a.append(s, t, g);
      a.addEventListener("click", () => { dismissMenu(); action(); });
      menuEl.appendChild(a);
    };

    menuEl.innerHTML = "";
    row(
      "Solve reCAPTCHA v2 grid",
      solveRecaptchaGrid,
      "🖼",
      ai.key ? "AI ready" : "need key"
    );
    row("Solve text / math CAPTCHA", solveTextOrMath, "🔤", ai.key ? "AI ready" : "need key");
    row("Solve hCaptcha text", solveHcaptchaText, "🔡", ai.key ? "AI ready" : "need key");
    row("Relay to 2captcha", () => relayToTwoCaptcha(""), "📡", ai.twoKey ? "key set" : "need key");

    const o = getOpts();
    row(o.autoSolve ? "Auto-solve: ON" : "Auto-solve: OFF", () => {
      const n = getOpts(); n.autoSolve = !n.autoSolve; setOpts(n); toast("Auto-solve " + (n.autoSolve ? "on" : "off"));
    }, "⚡", "");

    row("Set shared AI key…", () => {
      const k = prompt("OpenAI-compatible API key (stored shared across your scripts):", ai.key);
      if (k === null) return;
      localStorage.setItem(SHARED_AI_KEY, k);
      toast("Shared AI key " + (k ? "set" : "cleared"), k ? "warn" : "error");
    }, "🔑", ai.key ? "set" : "unset");

    row("Set AI endpoint…", () => {
      const e = prompt("OpenAI-compatible endpoint (default: OpenAI):", ai.endpoint);
      if (e === null) return;
      localStorage.setItem(SHARED_AI_ENDPOINT, e);
      toast("AI endpoint: " + e);
    }, "🌐", ai.endpoint.includes("openai") ? "openai" : "custom");

    row("Set AI model…", () => {
      const m = prompt("Model name:", ai.model);
      if (m === null) return;
      localStorage.setItem(SHARED_AI_MODEL, m);
      toast("AI model: " + m);
    }, "🧠", ai.model || "gpt-4o-mini");

    row("Set 2captcha key…", () => {
      const k = prompt("2captcha API key:", o.twoCaptchaKey);
      if (k === null) return;
      const n = getOpts(); n.twoCaptchaKey = k; setOpts(n);
      toast("2captcha key " + (k ? "set" : "cleared"));
    }, "📡", o.twoCaptchaKey ? "set" : "unset");

    document.body.appendChild(menuEl);
    document.addEventListener("click", dismissMenu, true);
    document.addEventListener("keydown", onKey, true);
  }

  /* --------------------------- auto-solve -------------------------- */
  function autoSolve() {
    const o = getOpts();
    if (!o.autoSolve || !o.enabled) return;
    // reCAPTCHA v2 in-frame
    if (document.querySelector(".rc-selectable") || document.querySelector("#recaptcha")) {
      solveRecaptchaGrid();
      return;
    }
    // hCaptcha
    if (document.querySelector(".h-captcha") || document.querySelector("iframe[src*='hcaptcha']")) {
      solveHcaptchaText();
      return;
    }
    // generic text/math
    if (document.querySelector("img[src*='captcha']")) {
      solveTextOrMath();
    }
  }

  /* --------------------------- wiring ------------------------------- */
  function init() {
    document.addEventListener("contextmenu", (e) => {
      const o = getOpts();
      if (!o.enabled) return;
      // Only show the menu when a CAPTCHA is actually on the page
      const hasCaptcha =
        document.querySelector(".rc-selectable, #recaptcha, .h-captcha, iframe[src*='hcaptcha'], img[src*='captcha'], input[name*='captcha']");
      if (!hasCaptcha) return;
      e.preventDefault();
      e.stopPropagation();
      openMenu(e.clientX, e.clientY);
    });

    if (getOpts().autoSolve) {
      // Poll for CAPTCHA appearance
      let timer = 0;
      (function watch() {
        clearTimeout(timer);
        autoSolve();
        timer = setTimeout(watch, 1500);
      })();
    }
  }

  init();
})();

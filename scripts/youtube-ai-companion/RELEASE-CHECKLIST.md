# Release checklist

Status: **development preview; release gates remain open**. Documentation review: 2026-11-27.

This checklist distinguishes source inspection, historical fixture results, installed-artifact verification, live upstream behavior, and publication. A checked item describes only its stated evidence. Other workers' pending changes are not completed features. See [README.md](README.md) for scope, setup, privacy, and limitations. Shared workspace knowledge remains canonical at `C:/ws/docs/okf/`; this file is the repository's release record, not a copy of that bundle.

## Evidence already available

- [x] Read the repository's `AGENTS.md`, preview README, source modules, build and installation scripts, package commands, and a browser fixture before preparing these documents.
- [x] Confirmed from source that the installable artifact is a JavaScript `.user.js` bundle; the script does not install or start g4f.
- [x] Documented ordered fallback, optional endpoint-bound credentials, sharing consent, and the distinction between structural evidence validation and factual accuracy.
- [x] Preserved the earlier README's report of 10 passing unit tests and 6 passing Chrome fixture tests as **historical evidence only**. No fresh application test run was performed during this documentation pass.
- [x] Preserved the earlier installation blocker: `INTERNAL_ERROR: extension not connected`. That report is not proof of the current connection state.

## 1. Freeze and inspect the candidate

- [ ] Wait for source and test owners to finish; record the exact candidate commit and artifact SHA-256. Do not assign passing results from an earlier source revision to this candidate.
- [ ] Review the complete diff for correctness, secrets, endpoint credential isolation, untrusted text rendering, request cancellation, and consent invalidation.
- [ ] Reconcile README capabilities with the final implementation, including any changed settings UI, transcript handling, chat behavior, or player controls. Do not mark pending features as shipped.
- [ ] Verify package version and userscript metadata agree; check grants, connect permissions, match patterns, and raw-main update/download URLs. If a shared core is introduced, verify its published versioned filename and the installed dependency separately.
- [ ] Check repository license and documentation links, and update canonical workspace knowledge through its owner where behavior has changed.
- [ ] Compare any SponsorBlock-compatible fields against the official API and Types references in README; keep local AI annotations distinct from community data and verify there are no submission or vote endpoints. Schema compatibility is not tested extension coexistence.
- [ ] Before any DeArrow integration, resolve userscript eligibility and the applicable Database and API License at the official GitHub wiki link in README. Until then, keep integration disabled and make no free-access claim.

## 2. Build and local automated verification

Run from this repository after candidate changes have settled:

```sh
npm ci
npm run build
npm run check
node --check youtube-ai-companion.user.js
npm test
npm run test:browser
```

- [ ] Record command exit codes, test counts, date, runtime/browser versions, candidate revision, and any failures. Syntax checks alone are not behavioral tests.
- [ ] Confirm the generated artifact matches the candidate source and that tests exercise that artifact, not a stale build.
- [ ] Review coverage for invalid caption timestamps, evidence IDs and segment bounds, uncited gaps, malformed/empty/truncated provider responses, fallback order, disabled destinations, credential isolation, and cancellation.
- [ ] Exercise fixture UI flows for import, summary, questions, segments, settings, consent revocation, and video navigation, with any unsupported flows explicitly identified.

**Boundary:** browser fixtures mock the YouTube page, GM APIs, and AI responses. Passing them proves neither ScriptCat installation nor actual YouTube extraction or model availability. A local stub server is transport evidence, not an upstream AI test.

## 3. Authorized ScriptCat installation

- [ ] Pair the intended ScriptCat External Access instance with sctl; do not confuse Browser pairing with extension pairing. Keep pairing secrets out of reports.
- [ ] Run `npm run install:scriptcat` and satisfy the extension's approval policy without bypassing it. Record errors verbatim after removing secrets.
- [ ] Record the installed script UUID/version and read its source using `sctl get <uuid> -o source`. Compare it with the tested artifact; explain any manager normalization rather than accepting a version label alone.
- [ ] On a real YouTube watch page, confirm the installed script actually loads, open its UI and Settings menu, and inspect console errors. Repo files or injected fixture copies do not establish installed behavior.

## 4. Live YouTube and upstream AI

- [ ] Choose an authorized public video with available captions. Open its real transcript and test extraction; compare several timestamps, text, cue count, and final cue timing with the page. Report incomplete coverage rather than inferring completeness.
- [ ] Import known VTT/SRT/JSON captions in the installed script and exercise timestamp seeking against real playback.
- [ ] Start or select a separately managed g4f server and verify its configured API base and model `auto` with a real completion through the installed script. Record the date, nonsecret provider/model identity when available, and outcome. A listening port or HTTP health response is insufficient.
- [ ] Explicitly consent before sending a short, nonprivate transcript/question. Check summary, question answering, and segment suggestions against the actual cues; assess semantic support manually, not only schema acceptance.
- [ ] If an OpenAI-compatible fallback is configured, approve that destination and any costs first; use a short nonprivate sample to verify ordered fallback and endpoint-specific key handling. Do not deliberately consume quotas to force failure. If not configured, mark this live path unverified.
- [ ] Check cancel, consent revocation, transcript replacement, provider changes, and YouTube single-page navigation; verify stale results do not attach to a different video. Cancellation cannot retract a request already received upstream.
- [ ] Confirm no automatic SponsorBlock submission, vote, or destructive account action occurs. If coexistence is claimed, test the installed candidate alongside SponsorBlock and record extension versions, settings, playback behavior, and conflicts separately from schema tests. Restore temporary test settings and remove temporary credentials through the approved UI.

**Privacy gate:** localhost g4f may forward content to external upstreams. Fallback can disclose the same transcript and question to multiple enabled destinations, including after response validation fails. Optional keys do not guarantee unauthenticated access, free service, or availability. Do not record secrets, authorization headers, private transcripts, or raw provider responses in public evidence.

## 5. Public publication and remote verification

These steps belong to the release coordinator; this documentation task does not authorize or perform commits, pushes, or metadata changes.

- [ ] Confirm the actual remote default branch and intended public repository; for this non-fork project, publish through the approved `main` workflow while preserving unrelated work and active PR branches.
- [ ] Commit the reviewed project files and built artifact, then push the approved candidate. An existing repository or remote URL does not prove the implementation is published.
- [ ] Observe CI for that exact commit and resolve failures; retain a run URL as evidence. A workflow file on disk is not a passing remote run.
- [ ] Fetch the public raw install/update artifact and compare it with the released build. Verify documentation links and any published shared-core dependency.
- [ ] Verify installation/update from the published artifact in the authorized manager, then repeat the minimal live smoke test. Record what was not exercised.
- [ ] Publish release notes identifying preview limitations and the tested artifact. Do not describe the release as fully verified while any required installed/live gate remains open.

## 6. Umbrella submodule and handoff

- [ ] Through the workspace owner, verify `.gitmodules` and the gitlink point to this repository and the exact publicly reachable project commit; preserve unrelated staged and unstaged changes.
- [ ] Commit and publish the scoped umbrella submodule change under the user's authorization. Do not bundle workspace credentials or unrelated projects into that commit.
- [ ] Record project commit, public artifact URL/hash, CI run URL, installed-source comparison, live test outcomes, and umbrella commit in the final handoff.
- [ ] Update this checklist and README with dated, candidate-specific evidence. List every remaining blocker, unverified path, and next concrete action; do not replace them with “mostly done.”

## Release evidence record

| Evidence | Current status |
| --- | --- |
| Final candidate commit and artifact hash | Pending source integration and build |
| Fresh unit and browser fixture results | 2026-11-28: build and syntax checks passed; 27 unit tests and 17 Playwright fixture tests passed. Sidebar tests load the rebuilt artifact; chapter/highlight auto-skip exclusion and rejection of unsupported full-video labels are covered. |
| Installed UUID/source match | 2026-11-28: installed enabled as 25f7bf1b-a005-5a9f-9f7d-bd77f4f0bf13; source matched after line-ending normalization. Artifact SHA-256: 0670F2322ABBDAD7BDF0080E611657E87FDBA88098384785D5E498957E04408C. |
| Real YouTube extraction and seeking | Sidebar loaded in secondary-inner and expanded with all nine tabs on a live watch page. Extraction, markers with real analysis, and automatic skipping remain unverified: browser instance 6538165844651382b2a8ed029abfa423 alternated between Chrome and Edge, causing repeated NOT_FOUND for the verification tab. |
| Real g4f completion | Unverified |
| Optional compatible-provider fallback | Unverified; requires configured, approved endpoint |
| Remote CI for candidate | Unverified |
| Public candidate artifact | Publication not verified |
| Umbrella gitlink commit | Pending coordinator verification and scoped commit |

<footer class="hire-me">
    <h3>Hire me</h3>
    <p>Chirag Singhal — building free, open APIs and tools.</p>
    <p>
        <a href="mailto:chirag@oriz.in">chirag@oriz.in</a> ·
        <a href="https://github.com/chirag127">GitHub</a> ·
        <a href="https://www.linkedin.com/in/chirag127/">LinkedIn</a> ·
        <a href="https://x.com/singhal127">X</a> ·
        <a href="https://www.youtube.com/@ChiragSinghal127">YouTube</a> ·
        <a href="https://www.instagram.com/chiragsinghal127/">Instagram</a> ·
        <a href="https://www.reddit.com/user/Far_Macaron_9910/">Reddit</a> ·
        <a href="https://buymeacoffee.com/chirag127">Buy me a coffee</a>
    </p>
</footer>

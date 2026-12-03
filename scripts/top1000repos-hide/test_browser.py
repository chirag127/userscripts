from pathlib import Path
from playwright.sync_api import sync_playwright, expect

# Test the actual userscript against a deterministic site-shaped DOM.
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.set_content('<ol><li><a href="https://github.com/owner/repo">owner/repo</a><button>🙈</button><button>🔖</button></li></ol>')
    page.evaluate("document.querySelector('button').addEventListener('click', e => e.target.closest('li').remove())")
    page.add_script_tag(path=str(Path(__file__).with_name('top1000repos-hide.user.js')))
    expect(page.get_by_role('button', name='Hide owner/repo', exact=True)).to_have_text('🙈 Hide repo')
    expect(page.get_by_role('button', name='🔖', exact=True)).to_have_count(1)
    page.get_by_role('button', name='Hide owner/repo', exact=True).click()
    expect(page.locator('ol > li')).to_have_count(0)
    page.evaluate("document.querySelector('ol').innerHTML='<li><a href=\"https://github.com/next/repo\">next/repo</a><button>🙈</button></li>'")
    expect(page.get_by_role('button', name='Hide next/repo', exact=True)).to_have_count(1)
    browser.close()
    print('PASS: labels, preserved native click handler, untouched bookmark, dynamic rows')

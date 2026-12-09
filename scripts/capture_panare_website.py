"""Capture Panare Hospital website screenshots at 1440x900."""

from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'tmp' / 'panare-screens'
OUT.mkdir(parents=True, exist_ok=True)
VIEWPORT = {'width': 1440, 'height': 900}


def shot(page, name: str) -> None:
    path = OUT / f'{name}.png'
    page.screenshot(path=path, full_page=False)
    print(f'wrote {path.name}')


def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport=VIEWPORT)
        page.goto('https://panarehos.moph.go.th/', wait_until='networkidle')
        shot(page, 'home')
        page.get_by_text('กิจกรรม', exact=True).scroll_into_view_if_needed()
        page.wait_for_timeout(400)
        shot(page, 'activities')
        page.locator('[role="tabpanel"]').first.scroll_into_view_if_needed()
        page.wait_for_timeout(400)
        shot(page, 'news')
        page.goto('https://panarehos.moph.go.th/dynamic/vision', wait_until='networkidle')
        shot(page, 'vision')
        page.goto('https://panarehos.moph.go.th/dynamic/history', wait_until='networkidle')
        page.wait_for_timeout(800)
        shot(page, 'history')
        browser.close()


if __name__ == '__main__':
    main()
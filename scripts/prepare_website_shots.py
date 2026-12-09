"""Copy Panare Hospital website screenshots into public/projects/website."""

from pathlib import Path

from PIL import Image

ASSETS = Path(
    r'C:\Users\saofid\.grok\agent-host-daemon\projects'
    r'\C-Users-saofid-Dev-portfolio-portfolio\assets'
)
TMP = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\tmp\panare-screens')
OUT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\public\projects\website')
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    ('home', ASSETS / 'image-65c3247a-3db2-432e-a461-92ab6f00d3ab.jpg'),
    ('home-dark', TMP / 'home.png'),
    ('activities', ASSETS / 'image-6d20571d-667d-4e2e-a948-a937120a0762.jpg'),
    ('activities-dark', ASSETS / 'image-0397ca25-c031-4f3e-912d-b36eec9d35c5.jpg'),
    ('news', ASSETS / 'image-98f1acf0-cbc1-43d7-bc32-f1475feb68b9.png'),
    ('news-dark', TMP / 'news.png'),
    ('vision', TMP / 'vision.png'),
    ('history', ASSETS / 'image-0079f815-ab00-4fc3-937a-1a12f9cf6a11.jpg'),
    ('history-dark', TMP / 'history.png'),
]


def main() -> None:
    for old in OUT.glob('*'):
        if old.is_file():
            old.unlink()
            print(f'removed {old.name}')

    for name, src in SHOTS:
        if not src.is_file():
            raise FileNotFoundError(src)
        im = Image.open(src).convert('RGB')
        path = OUT / f'{name}.jpg'
        im.save(path, 'JPEG', quality=92, optimize=True, progressive=True)
        print(f'wrote {path.name} {im.size}')


if __name__ == '__main__':
    main()

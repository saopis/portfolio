"""Convert Panare Hospital website screenshots into public/projects/website."""

from pathlib import Path

from PIL import Image

ROOT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio')
SRC = ROOT / 'tmp' / 'panare-screens'
OUT = ROOT / 'public' / 'projects' / 'website'
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    ('home', 'home.png'),
    ('activities', 'activities.png'),
    ('news', 'news.png'),
    ('vision', 'vision.png'),
    ('history', 'history.png'),
]


def main() -> None:
    for old in OUT.glob('*'):
        if old.is_file():
            old.unlink()
            print(f'removed {old.name}')

    for name, filename in SHOTS:
        src = SRC / filename
        if not src.is_file():
            raise FileNotFoundError(src)
        im = Image.open(src).convert('RGB')
        path = OUT / f'{name}.jpg'
        im.save(path, 'JPEG', quality=92, optimize=True, progressive=True)
        print(f'wrote {path.name} {im.size}')


if __name__ == '__main__':
    main()
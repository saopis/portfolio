"""Copy Queue Management screenshots into public/ without cropping."""

from pathlib import Path

from PIL import Image

ASSETS = Path(
    r'C:\Users\saofid\.grok\agent-host-daemon\projects'
    r'\C-Users-saofid-Dev-portfolio-portfolio\assets'
)
OUT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\public\projects\queue')
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    (
        'display',
        ASSETS / 'image__2_-1c106cb9-23d9-49e9-827a-11db56d3ceb3.png',
    ),
    (
        'calling',
        ASSETS / 'image__1_-626673b2-7d97-4944-b65e-1c1751be7622.png',
    ),
    (
        'onsite',
        ASSETS / '20260518_100218-30886a76-fcf1-444b-8097-38112aa80b99.jpg',
    ),
    (
        'console',
        ASSETS / 'image-ef82602c-853e-4b52-af3d-25ae539cdb7e.png',
    ),
]


def main() -> None:
    for old in OUT.glob('*'):
        if old.is_file():
            old.unlink()
            print(f'removed {old.name}')

    for name, src in SHOTS:
        im = Image.open(src).convert('RGB')
        path = OUT / f'{name}.jpg'
        im.save(path, 'JPEG', quality=92, optimize=True, progressive=True)
        print(f'wrote {path.name} {im.size} (no crop)')


if __name__ == '__main__':
    main()

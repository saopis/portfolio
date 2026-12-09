"""Copy asset management screenshots into public/ without cropping."""

from pathlib import Path

from PIL import Image

ASSETS = Path(
    r'C:\Users\saofid\.grok\agent-host-daemon\projects'
    r'\C-Users-saofid-Dev-portfolio-portfolio\assets'
)
OUT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\public\projects\asset')
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    (
        'list',
        ASSETS / '10-44a8b0b2-fc96-4032-8e4c-2b11b9c764b2.png',
    ),
    (
        'search',
        ASSETS / 'image-bb628156-4445-4edc-bb45-afc2f0c622f6.jpg',
    ),
    (
        'detail',
        ASSETS / '11-d4df74e8-417d-4d1a-9c35-1fceb2dfe39b.png',
    ),
    (
        'sets',
        ASSETS / '12-7512ba89-88df-422f-9c21-9c7a83ebd050.png',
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
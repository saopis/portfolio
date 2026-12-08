"""Copy E-Slip screenshots into public/ without cropping."""

from pathlib import Path

from PIL import Image

ASSETS = Path(
    r'C:\Users\saofid\.grok\agent-host-daemon\projects'
    r'\C-Users-saofid-Dev-portfolio-portfolio\assets'
)
OUT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\public\projects\eslip')
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    (
        'upload',
        ASSETS / 'image-2274507b-1d9d-464d-a1e4-3d974303ba86.png',
    ),
    (
        'list',
        ASSETS / '6-7d92c3f2-a54a-4c8a-9d02-425cbcaa5bfe.png',
    ),
    (
        'detail',
        ASSETS / '7-1f48b6a7-571b-4ce4-8747-b701f67ce0a4.png',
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

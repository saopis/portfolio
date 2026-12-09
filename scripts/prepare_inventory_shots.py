"""Copy inventory management screenshots into public/ without cropping."""

from pathlib import Path

from PIL import Image

ASSETS = Path(
    r'C:\Users\saofid\.grok\agent-host-daemon\projects'
    r'\C-Users-saofid-Dev-portfolio-portfolio\assets'
)
OUT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\public\projects\inventory')
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    (
        'balance',
        ASSETS / 'image-0e1f4d5f-0537-4084-9542-7bba8a1a2196.png',
    ),
    (
        'materials',
        ASSETS / 'image-f10dbb39-1285-45d1-9e88-128fb429a523.png',
    ),
    (
        'receive',
        ASSETS / 'image-96250450-f51d-4eb6-b036-3fc1e12b071d.png',
    ),
    (
        'withdraw',
        ASSETS / 'image-0d5bc020-bf42-4aff-8447-a98fb78c36af.png',
    ),
    (
        'movement',
        ASSETS / 'image-e73f0acf-cf21-4259-8ffa-42bb3885d91c.png',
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
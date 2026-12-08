"""Copy IPD screenshots into public/ without cropping."""

from pathlib import Path

from PIL import Image

ASSETS = Path(
    r'C:\Users\saofid\.grok\agent-host-daemon\projects'
    r'\C-Users-saofid-Dev-portfolio-portfolio\assets'
)
OUT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\public\projects\ipd')
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    (
        'dashboard',
        ASSETS / '2-72cf5015-96b5-4a57-925d-f12c1ced45e8.png',
    ),
    (
        'assessment',
        ASSETS / '1-b1943ac8-94d1-4427-b79f-889ede54ce82.png',
    ),
    (
        'vitals',
        ASSETS / '3-45998940-6f8c-445b-a065-a91cbbc028f7.png',
    ),
    (
        'orders',
        ASSETS / 'Untitled_Design__4_-7d2cae37-2fe8-4bc9-a622-e10fc9465555.png',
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

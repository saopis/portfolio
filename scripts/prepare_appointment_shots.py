"""Copy Online Appointment screenshots into public/ without cropping."""

from pathlib import Path

from PIL import Image

ASSETS = Path(
    r'C:\Users\saofid\.grok\agent-host-daemon\projects'
    r'\C-Users-saofid-Dev-portfolio-portfolio\assets'
)
OUT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\public\projects\appointment')
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    (
        'booking',
        ASSETS / '5-6cc990f0-d91d-47a1-bb30-47419e0563f2.jpg',
    ),
    (
        'calendar',
        ASSETS / '6-533008ce-192f-4c30-91c3-7e5c6f4b87d7.png',
    ),
    (
        'services',
        ASSETS / '7-c26a676e-c22f-41a7-a763-a86dd9c4c642.png',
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

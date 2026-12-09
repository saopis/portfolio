"""Copy maintenance / repair screenshots into public/ without cropping."""

from pathlib import Path

from PIL import Image

ASSETS = Path(
    r'C:\Users\saofid\.grok\agent-host-daemon\projects'
    r'\C-Users-saofid-Dev-portfolio-portfolio\assets'
)
OUT = Path(r'C:\Users\saofid\Dev\portfolio\portfolio\public\projects\maintenance')
OUT.mkdir(parents=True, exist_ok=True)

SHOTS = [
    (
        'queue',
        ASSETS / 'image-ad88d8f5-abe0-4bcf-b4dd-7578396da016.png',
    ),
    (
        'report',
        ASSETS / 'image-54b05daf-355c-4fbb-b131-ffd5739a18fb.png',
    ),
    (
        'search',
        ASSETS / 'image-bdccade8-eddc-4b55-99ee-45a993bb806d.jpg',
    ),
    (
        'update',
        ASSETS / 'image-3b920210-d72d-474e-a581-69a73e35e945.png',
    ),
    (
        'detail',
        ASSETS / 'image-04018585-6909-4636-844f-c1347fcee885.png',
    ),
    (
        'approval',
        ASSETS / 'image-4107f73c-03a2-436b-ad1e-6f2f70a3d2bb.png',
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
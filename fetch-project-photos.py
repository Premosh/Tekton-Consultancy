import urllib.request
from pathlib import Path

photos = {
    'community-college-campus': '1562774053-701939374585',
    'corporate-office-fit-out': '1497366811353-6870744d04b2',
    'garden-villas': '1600047509807-ba8f99d2cdde',
}
for name, photo_id in photos.items():
    url = f'https://images.unsplash.com/photo-{photo_id}?fit=crop&w=1400&q=85&fm=jpg'
    with urllib.request.urlopen(url, timeout=30) as response:
        data = response.read()
    if not data.startswith(b'\xff\xd8'):
        raise RuntimeError(f'Expected JPEG for {name}')
    Path(f'public/images/{name}.jpg').write_bytes(data)
    print(name, len(data))

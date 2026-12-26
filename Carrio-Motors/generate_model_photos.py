import json
import os

try:
    from PIL import Image, ImageEnhance, ImageFilter
except Exception:
    raise SystemExit("Pillow is required")

root = os.path.dirname(os.path.abspath(__file__))
base_dir = os.path.join(root, 'assets', 'images', 'cars')
out_dir = os.path.join(base_dir, 'models')
os.makedirs(out_dir, exist_ok=True)

with open(os.path.join(root, 'js', 'cars.json'), 'r', encoding='utf-8') as f:
    cars = json.load(f)

for index, car in enumerate(cars, start=1):
    brand = car['brand'].lower()
    source = os.path.join(base_dir, brand + '.jpg')
    if not os.path.exists(source):
        source = os.path.join(base_dir, 'bmw.jpg')

    image = Image.open(source).convert('RGB')
    iw, ih = image.size
    scale = 0.78 + (index % 7) * 0.025
    cw, ch = int(iw * scale), int(ih * scale)
    left = ((index * 37) % max(1, iw - cw))
    top = ((index * 23) % max(1, ih - ch))
    image = image.crop((left, top, left + cw, top + ch)).resize((900, 600), Image.Resampling.LANCZOS)

    if index % 4 == 1:
        image = image.transpose(Image.Transpose.FLIP_LEFT_RIGHT)

    enhancer = ImageEnhance.Color(image)
    image = enhancer.enhance(0.78 + (index % 6) * 0.08)
    enhancer = ImageEnhance.Contrast(image)
    image = enhancer.enhance(0.92 + (index % 5) * 0.05)

    destination = os.path.join(out_dir, f'car-{index:03d}.jpg')
    image.save(destination, 'JPEG', quality=88, optimize=True)

print(f'Generated {len(cars)} unique model images')

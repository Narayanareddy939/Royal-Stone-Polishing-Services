import io, os, urllib.request
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw
import random

OUT = "/app/frontend/public/images"
os.makedirs(OUT, exist_ok=True)
IMGS = {
    "hero-corridor": "photo-1600421495550-158936f5ecfa",
    "white-curtain": "photo-1600328604921-300918f36018",
    "marble-chairs": "photo-1706629503586-2731f65587ae",
    "beige-doorway": "photo-1566272726777-91f06285e3c9",
    "tex-white": "photo-1558346648-9757f2fa4474",
    "tex-grey": "photo-1566305977571-5666677c6e98",
    "tex-carrara": "photo-1566041510394-cf7c8fe21800",
    "granite-tex": "photo-1628977614615-f5f4068361ed",
    "granite-kitchen": "photo-1603382004590-156d7669de57",
    "black-counter": "photo-1611066415991-4beffe4fd55b",
    "mopping": "photo-1758273238415-01ec03d9ef27",
    "golden-hall": "photo-1763645440085-9388172e85b3",
    "lobby": "photo-1677129667171-92abd8740fa3",
    "lobby-gold": "photo-1625244724120-1fd1d34d00f6",
    "black-desk": "photo-1660557989695-14fac79c086d",
    "mosaic": "photo-1654463928352-5b50eb452d70",
    "hex-mosaic": "photo-1695191388218-f6259600223f",
    "window": "photo-1482449609509-eae2a7ea42b7",
    "sofa": "photo-1633505899118-4ca6bd143043",
    "mattress": "photo-1759176170553-7c078c66c514",
    "office": "photo-1758448500688-3ababa93fd67",
    "office-glass": "photo-1497366754035-f200968a6e72",
    "stone-tiles": "flagged/photo-1622363405079-da46534ce5ec",
    "checker": "photo-1599031628962-1f6755a3b1b5",
    "bath-grey": "photo-1756079664354-34944e001f6d",
    "bath-gold": "photo-1576698483491-8c43f0862543",
    "bath-white": "photo-1564540579594-0930edb6de43",
    "hotel-room": "photo-1772476361154-e894ba10d757",
}


def save(img, name):
    for w, suffix in ((1600, ""), (720, "-sm")):
        im = img.copy()
        if im.width > w:
            im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
        im.save(f"{OUT}/{name}{suffix}.webp", "WEBP", quality=76, method=6)


for name, pid in IMGS.items():
    url = f"https://images.unsplash.com/{pid}?w=1800&q=82&fm=jpg"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    data = urllib.request.urlopen(req, timeout=60).read()
    img = Image.open(io.BytesIO(data)).convert("RGB")
    save(img, name)
    if name == "marble-chairs":
        w, h = img.size
        crop = img.crop((0, int(h * 0.25), w, h)).resize((1600, int(1600 * (h * 0.75) / w)))
        crop.save(f"{OUT}/after.webp", "WEBP", quality=80, method=6)
        dull = ImageEnhance.Color(crop).enhance(0.35)
        dull = ImageEnhance.Contrast(dull).enhance(0.6)
        dull = ImageEnhance.Brightness(dull).enhance(0.82)
        dull = dull.filter(ImageFilter.GaussianBlur(1.6))
        tint = Image.new("RGB", dull.size, (150, 132, 104))
        dull = Image.blend(dull, tint, 0.22)
        d = ImageDraw.Draw(dull, "RGBA")
        random.seed(7)
        for _ in range(260):
            x, y = random.randint(0, dull.width), random.randint(0, dull.height)
            l = random.randint(20, 160)
            dx, dy = random.randint(-l, l), random.randint(-l // 3, l // 3)
            d.line((x, y, x + dx, y + dy), fill=(70, 62, 50, random.randint(25, 70)), width=1)
        for _ in range(40):
            x, y = random.randint(0, dull.width), random.randint(0, dull.height)
            r = random.randint(20, 90)
            d.ellipse((x - r, y - r // 2, x + r, y + r // 2), fill=(110, 96, 78, random.randint(12, 30)))
        dull.save(f"{OUT}/before.webp", "WEBP", quality=80, method=6)
    print("ok", name)

"""Descarga una foto (URL base de images.unsplash.com) y la guarda como assets/img/p/blog-<nombre>.webp (1200x600).
Uso: python3 tools/blog_img.py <nombre> <url-base>  -> imprime la clave para IMG en build.py"""
import io, sys, urllib.request
from pathlib import Path
from PIL import Image
name, url = sys.argv[1], sys.argv[2].split("?")[0]
data = urllib.request.urlopen(url + "?w=1200&h=600&fit=crop&crop=entropy&fm=jpg&q=80", timeout=60).read()
im = Image.open(io.BytesIO(data)).convert("RGB").resize((1200, 600))
out = Path(__file__).resolve().parent.parent / "assets" / "img" / "p" / f"blog-{name}.webp"
im.save(out, "WEBP", quality=62, method=4)
print(f"p/blog-{name}")

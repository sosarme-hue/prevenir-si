#!/usr/bin/env python3
"""prevenir.si · generador estático.

Lee las páginas de src/ (Markdown con cabecera) y escribe la web en dist/.
Uso: pip install markdown && python3 build.py
"""
import html, json, re, shutil
from pathlib import Path

import markdown

ROOT = Path(__file__).parent
SRC, DIST, ASSETS = ROOT / "src", ROOT / "dist", ROOT / "assets"
SITE = "https://prevenir.si"
NAME = "prevenir.si"
TAGLINE = "Seguros, con las cosas claras"
MAIL = "partenopides@gmail.com"
UPDATED = "15 de diciembre de 2026"
# Identificador de Google Analytics de prevenir.si. Vacío: no se carga Analytics
# ni se muestra el aviso de cookies (la web no usa cookies no necesarias).
GA_ID = ""

# Secciones: carpeta, título del menú, título de la portada de sección, entradilla
SECTIONS = [
    ("seguros", "Seguros"),
    ("prevencion", "Prevención"),
    ("siniestros", "Siniestros"),
    ("derechos", "Tus derechos"),
    ("herramientas", "Herramientas"),
    ("guias", "Guías"),
]
NAV = SECTIONS + [("paises", "Tu país")]
EXTRA_SECTIONS = ["paises", "proyecto"]

NETWORK = [
    ("Saberparainvertir", "https://saberparainvertir.com/", "ahorro, inversión y finanzas personales"),
    ("Medpedia", "https://medpedia.net/", "red de enciclopedias médicas"),
    ("Catdogpedia", "https://catdogpedia.com/", "perros y gatos"),
    ("Leypedia", "https://leypedia.com/", "derecho explicado"),
    ("Enciclopedias.si", "https://enciclopedias.si/", "todas las webs de la red"),
    ("Guias.ai", "https://guias.ai/", "guías locales de Cataluña"),
]


def esc(s):
    return html.escape(str(s), quote=True)


# ---------------------------------------------------------------- lectura

def parse(path):
    text = path.read_text(encoding="utf-8")
    meta, body = {}, text
    if text.startswith("---"):
        _, head, body = text.split("---", 2)
        for line in head.strip().splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                meta[k.strip()] = v.strip()
    for k in ("rel",):
        if k in meta:
            meta[k] = [x.strip() for x in meta[k].split(",") if x.strip()]
    meta.setdefault("orden", "50")
    return meta, body.strip()


def load():
    pages = {}
    for sec in [s for s, _ in SECTIONS] + EXTRA_SECTIONS:
        d = SRC / sec
        if not d.exists():
            continue
        for f in sorted(d.glob("*.md")):
            meta, body = parse(f)
            slug = f.stem
            key = sec if slug == "_index" else f"{sec}/{slug}"
            if sec == "proyecto" and slug != "_index":
                key = slug  # páginas del proyecto en la raíz: /aviso-legal/
            meta["key"], meta["section"], meta["body"] = key, sec, body
            pages[key] = meta
    for f in sorted(SRC.glob("*.md")):
        meta, body = parse(f)
        meta["key"], meta["section"], meta["body"] = f.stem, "", body
        pages[f.stem] = meta
    return pages


# ---------------------------------------------------------------- Markdown

BOX = {"resumen": "summary", "alerta": "box box-alerta", "clave": "box box-clave", "prevenir": "box box-prevenir"}
BOX_TITLE = {"resumen": "En resumen", "alerta": "", "clave": "", "prevenir": "Para prevenir"}


def slugify(s):
    import unicodedata
    s = unicodedata.normalize("NFD", re.sub(r"<[^>]+>", "", s)).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def md(text, depth):
    """Convierte Markdown en HTML con cajas ::: y enlaces internos relativos."""
    def box(m):
        kind, inner = m.group(1), m.group(2)
        cls = BOX.get(kind, "box")
        title = BOX_TITLE.get(kind, "")
        head = f'<div class="eyebrow">{title}</div>' if title else ""
        return f'\n<div class="{cls}" markdown="1">\n{head}\n\n{inner}\n\n</div>\n'
    text = re.sub(r"^::: *(\w+)\s*\n(.*?)\n:::\s*$", box, text, flags=re.S | re.M)
    h = markdown.markdown(text, extensions=["tables", "attr_list", "sane_lists", "md_in_html", "toc"],
                          extension_configs={"toc": {"slugify": lambda s, sep: slugify(s)}})
    h = re.sub(r"<table>", '<div class="tablewrap"><table>', h).replace("</table>", "</table></div>")
    # enlaces internos escritos como /seccion/pagina/ -> relativos
    pre = "../" * depth
    h = re.sub(r'href="/([^"]*)"', lambda m: f'href="{pre}{m.group(1)}"' if not m.group(1).startswith("/") else m.group(0), h)
    h = re.sub(r'href="(https?://[^"]+)"', r'href="\1" rel="noopener"', h)
    return h


def toc(body_html):
    items = re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', body_html)
    if len(items) < 3:
        return ""
    lis = "".join(f'<li><a href="#{i}">{re.sub("<[^>]+>", "", t)}</a></li>' for i, t in items)
    return f'<div class="card"><h3>En esta página</h3><ol>{lis}</ol></div>'


# ---------------------------------------------------------------- plantilla

def url_of(key):
    return "" if key == "index" else f"{key}/"


def head(title, desc, key, depth, extra_ld=None):
    pre = depth if isinstance(depth, str) else "../" * depth
    canon = f"{SITE}/{url_of(key)}"
    full = f"{title} · {NAME}" if key != "index" else f"{NAME} · {TAGLINE}"
    ld = [{"@context": "https://schema.org", "@type": "WebSite", "name": NAME, "url": SITE + "/", "inLanguage": "es"}]
    if extra_ld:
        ld += extra_ld
    ga = ""
    if GA_ID:
        ga = f'<script>window.GA_ID="{GA_ID}"</script>'
    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(full)}</title><meta name="description" content="{esc(desc)}"><link rel="canonical" href="{canon}">
<meta property="og:type" content="website"><meta property="og:title" content="{esc(full)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{canon}"><meta property="og:locale" content="es_ES"><meta property="og:image" content="{SITE}/assets/og-prevenir.png">
<link rel="icon" href="{pre}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="{pre}assets/site.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>{ga}
</head><body>"""


def header(depth, current):
    pre = depth if isinstance(depth, str) else "../" * depth
    links = "".join(
        f'<a href="{pre}{s}/"{" aria-current=page" if s == current else ""}>{t}</a>' for s, t in NAV)
    return f"""<a class="skip" href="#main" style="position:absolute;left:-9999px">Saltar al contenido</a>
<div class="top"><div class="wrap"><span>Información de seguros en español, con contexto local.</span><span>Portal informativo · No vendemos seguros</span></div></div>
<header><div class="wrap bar"><a class="brand" href="{pre or './'}">prevenir<span>.si</span><small>{TAGLINE}</small></a><nav id="nav">{links}</nav><button class="menu" id="menu" aria-controls="nav" aria-expanded="false">Menú</button></div></header>"""


def footer(depth):
    pre = depth if isinstance(depth, str) else "../" * depth
    net = "".join(f'<a href="{u}" rel="noopener" title="{esc(d)}">{n}</a>' for n, u, d in NETWORK)
    ga_btn = '<button data-cookies>Configurar cookies</button>' if GA_ID else ""
    return f"""<footer class="footer"><div class="wrap"><div class="footer-grid"><div><a class="brand" href="{pre or './'}">prevenir<span>.si</span><small>{TAGLINE}</small></a><p style="margin-top:20px;max-width:390px">Portal informativo para entender los seguros en español. Información general: no vendemos seguros, no comparamos aseguradoras ni damos asesoramiento individual.</p><p style="margin-top:14px">De la misma red:</p><div class="network">{net}</div></div>
<div><h3>Explora</h3><a href="{pre}seguros/">Tipos de seguros</a><a href="{pre}seguros/obligatorios/">Seguros obligatorios</a><a href="{pre}prevencion/">Prevención de riesgos</a><a href="{pre}herramientas/">Herramientas</a><a href="{pre}guias/">Guías</a><a href="{pre}glosario/">Glosario</a></div>
<div><h3>Encuentra ayuda</h3><a href="{pre}siniestros/">Qué hacer ante un siniestro</a><a href="{pre}derechos/">Tus derechos como asegurado</a><a href="{pre}derechos/consorcio-de-compensacion-de-seguros/">Consorcio de Compensación</a><a href="{pre}paises/">Recursos oficiales por país</a><a href="{pre}preguntas-frecuentes/">Preguntas frecuentes</a></div></div>
<div class="footer-bottom"><div class="legal-links"><a href="{pre}quien-esta-detras/">Quién está detrás</a><a href="{pre}criterio-editorial/">Criterio editorial y transparencia</a><a href="{pre}aviso-legal/">Aviso legal</a><a href="{pre}privacidad/">Privacidad</a><a href="{pre}cookies/">Cookies</a>{ga_btn}</div>
<p style="margin-top:18px">Actualizado el {UPDATED}. La información es general y no sustituye la lectura de tu póliza ni el consejo de un profesional. Las condiciones dependen de cada contrato y de cada país.</p></div></div></footer>
<script src="{pre}assets/site.js"></script>"""


def crumbs(page, pages, depth):
    pre = "../" * depth
    parts = [f'<a href="{pre or "./"}">Inicio</a>']
    sec = page["section"]
    if sec and sec != "proyecto" and page["key"] != sec and sec in pages:
        parts.append(f'<a href="{pre}{sec}/">{esc(pages[sec]["title"])}</a>')
    parts.append(f'<span>{esc(page.get("short", page["title"]))}</span>')
    return '<div class="wrap crumbs">' + " › ".join(parts) + "</div>"


def card(p, depth, label=None):
    pre = "../" * depth
    lab = f'<div class="symbol">{esc(label)}</div>' if label else ""
    return (f'<a class="card link-card" href="{pre}{url_of(p["key"])}">{lab}<h3>{esc(p.get("short", p["title"]))}</h3>'
            f'<p>{esc(p["desc"])}</p><span class="more">Leer</span></a>')


def children(pages, sec):
    return sorted([p for k, p in pages.items() if p["section"] == sec and k != sec],
                  key=lambda p: (int(p["orden"]), p["title"]))


def render_page(page, pages):
    key = page["key"]
    depth = key.count("/") + 1
    pre = "../" * depth
    body = md(page["body"], depth)
    ld = []
    faqs = re.findall(r'<h3 id="[^"]+">(.*?\?)</h3>\s*<p>(.*?)</p>', body, re.S)
    if page.get("faq") == "si" and faqs:
        ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": re.sub("<[^>]+>", "", q), "acceptedAnswer": {"@type": "Answer", "text": re.sub("<[^>]+>", "", a)}} for q, a in faqs]})
    ld.append({"@context": "https://schema.org", "@type": "Article", "headline": page["title"], "description": page["desc"],
               "inLanguage": "es", "dateModified": "2026-12-15", "author": {"@type": "Person", "name": "Alejandro Rosàs Navarro"},
               "publisher": {"@type": "Organization", "name": NAME, "url": SITE + "/"}})
    out = [head(page["title"], page["desc"], key, depth, ld), header(depth, page["section"]), '<main id="main">',
           crumbs(page, pages, depth)]
    eyebrow = page.get("eyebrow") or (pages[page["section"]]["title"] if page["section"] in pages and page["section"] != key else "")
    out.append(f'<section class="page-hero"><div class="wrap"><div class="eyebrow">{esc(eyebrow)}</div><h1>{esc(page["title"])}</h1>'
               f'<p class="lead">{esc(page.get("lead", page["desc"]))}</p></div></section>')
    is_index = key == page["section"] and key in [s for s, _ in SECTIONS] + ["paises"]
    if is_index:
        out.append(f'<div class="wrap"><div class="prose" style="padding-top:35px">{body}</div>')
        kids = children(pages, page["section"])
        groups = {}
        for k in kids:
            groups.setdefault(k.get("grupo", ""), []).append(k)
        for g, items in groups.items():
            if g:
                out.append(f'<h2 style="margin-top:40px">{esc(g)}</h2>')
            out.append('<div class="index-grid" style="padding-top:15px">' + "".join(card(k, depth) for k in items) + "</div>")
        out.append("</div>")
    else:
        side = toc(body)
        rel = [pages[r] for r in page.get("rel", []) if r in pages]
        if rel:
            side += '<div class="card"><h3>Relacionado</h3><ul>' + "".join(
                f'<li><a href="{pre}{url_of(r["key"])}">{esc(r.get("short", r["title"]))}</a></li>' for r in rel) + "</ul></div>"
        side += f'<div class="card"><h3>¿Tienes un siniestro?</h3><p style="margin:0">Mira <a href="{pre}siniestros/">qué hacer paso a paso</a> y <a href="{pre}derechos/reclamar-a-la-aseguradora/">cómo reclamar</a>.</p></div>'
        meta = (f'<p class="meta">Actualizado el {UPDATED}. Escrito por <a href="{pre}quien-esta-detras/">Alejandro Rosàs</a>. '
                f'Información general sobre España salvo que se indique otro país; no es asesoramiento ni sustituye las condiciones de tu póliza. '
                f'¿Has visto un error? Escríbenos a <a href="mailto:{MAIL}">{MAIL}</a>.</p>')
        out.append(f'<div class="wrap article-grid"><article class="prose">{body}{meta}</article><aside class="side">{side}</aside></div>')
        sibs = [p for p in children(pages, page["section"]) if p["key"] != key][:6] if page["section"] not in ("", "proyecto") else []
        if sibs:
            out.append('<section class="related"><div class="wrap"><h2>Sigue leyendo</h2><div class="grid">' +
                       "".join(card(s, depth) for s in sibs[:3]) + "</div></div></section>")
    out.append("</main>" + footer(depth) + "</body></html>")
    write(key, "\n".join(out))


def write(key, content):
    path = DIST / (url_of(key) + "index.html" if key != "index" else "index.html")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


# ---------------------------------------------------------------- portada

def render_home(pages):
    tpl = (SRC / "_portada.html").read_text(encoding="utf-8")
    seguros = children(pages, "seguros")
    data = [[p["key"].split("/")[1], p.get("short", p["title"]), p["desc"], p.get("filtro", "personas")] for p in seguros if p.get("filtro")]
    def cards(sec, n=6):
        return "".join(card(p, 0) for p in children(pages, sec)[:n])
    tpl = (tpl.replace("{{SEGUROS_JSON}}", json.dumps(data, ensure_ascii=False))
              .replace("{{PREVENCION}}", cards("prevencion", 6))
              .replace("{{DERECHOS}}", cards("derechos", 3))
              .replace("{{HERRAMIENTAS}}", cards("herramientas", 6)))
    ld = [{"@context": "https://schema.org", "@type": "Organization", "name": NAME, "url": SITE + "/", "email": MAIL}]
    out = head(NAME, pages["index"]["desc"], "index", 0, ld) + header(0, "") + tpl + footer(0) + "</body></html>"
    write("index", out)


def render_404(pages):
    out = (head("Página no encontrada", "La página que buscas no existe o ha cambiado de dirección.", "404", "/") + header("/", "") +
           '<main id="main"><section class="page-hero"><div class="wrap"><div class="eyebrow">Error 404</div><h1>Esta página no existe.</h1>'
           '<p class="lead">Puede que la dirección haya cambiado. Empieza por la <a href="/">portada</a>, los <a href="/seguros/">tipos de seguros</a> o <a href="/siniestros/">qué hacer ante un siniestro</a>.</p></div></section></main>'
           + footer("/") + "</body></html>")
    (DIST / "404.html").write_text(out, encoding="utf-8")


def sitemap(pages):
    urls = [SITE + "/"] + [f"{SITE}/{url_of(k)}" for k in sorted(pages) if k != "index"]
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(
        f"<url><loc>{u}</loc><lastmod>2026-12-15</lastmod></url>\n" for u in urls) + "</urlset>\n"
    (DIST / "sitemap.xml").write_text(xml, encoding="utf-8")
    (DIST / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")


def check_links(pages):
    bad = []
    for f in DIST.rglob("*.html"):
        if f.name == "404.html":
            continue
        for h in re.findall(r'href="([^"#:]+)"', f.read_text(encoding="utf-8")):
            if h.startswith("http") or h.startswith("mailto"):
                continue
            t = (f.parent / h).resolve()
            if t.is_dir():
                t = t / "index.html"
            if not t.exists():
                bad.append((str(f.relative_to(DIST)), h))
    return bad


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    pages = load()
    for p in pages.values():
        if p["key"] != "index":
            render_page(p, pages)
    render_home(pages)
    render_404(pages)
    (DIST / "assets").mkdir(exist_ok=True)
    css = (ASSETS / "base.css").read_text(encoding="utf-8") + "\n" + (ASSETS / "extra.css").read_text(encoding="utf-8")
    (DIST / "assets" / "site.css").write_text(css, encoding="utf-8")
    for f in ASSETS.iterdir():
        if f.suffix in (".js", ".svg", ".png", ".jpg"):
            shutil.copy(f, DIST / "assets" / f.name)
    shutil.copy(ASSETS / "htaccess", DIST / ".htaccess")
    sitemap(pages)
    bad = check_links(pages)
    print(f"{len(pages)} páginas · {len(bad)} enlaces rotos")
    for b in bad[:40]:
        print("  roto:", *b)


if __name__ == "__main__":
    main()

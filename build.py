#!/usr/bin/env python3
"""prevenir.si · generador estático.

Lee las páginas de src/ (Markdown con cabecera) y escribe la web en dist/.
Uso: pip install markdown && python3 build.py
"""
import hashlib, html, json, re, shutil
_IV = {}
def iv(im):
    """Versión corta de una imagen (hash del archivo) para que el navegador no use la copia vieja."""
    if im not in _IV:
        f = __import__("pathlib").Path(__file__).parent / "assets" / "img" / (im + ".webp")
        _IV[im] = hashlib.md5(f.read_bytes()).hexdigest()[:8] if f.exists() else "0"
    return _IV[im]
VER = hashlib.md5(b"".join(p.read_bytes() for p in sorted(__import__("pathlib").Path(__file__).parent.joinpath("assets").glob("*.*")))).hexdigest()[:8]
from pathlib import Path

import markdown

ROOT = Path(__file__).parent
SRC, DIST, ASSETS = ROOT / "src", ROOT / "dist", ROOT / "assets"
SITE = "https://prevenir.si"
NAME = "prevenir.si"
TAGLINE = "Seguros, con las cosas claras"
MAIL = "partenopides@gmail.com"
UPDATED = "18 de diciembre de 2026"
# Identificador de Google Analytics de prevenir.si. Vacío: no se carga Analytics
# ni se muestra el aviso de cookies (la web no usa cookies no necesarias).
GA_ID = ""

# Secciones: carpeta, título del menú, título de la portada de sección, entradilla
SECTIONS = {
    "es": [("seguros", "Seguros"), ("prevencion", "Prevención"), ("siniestros", "Siniestros"),
           ("derechos", "Tus derechos"), ("ciberseguridad", "Ciberseguridad"), ("extranjeros", "Extranjeros"), ("herramientas", "Herramientas"), ("guias", "Guías"), ("paises", "Tu país"), ("blog", "Blog")],
    "en": [("en/insurance", "Insurance"), ("en/prevention", "Prevention"), ("en/claims", "Claims"),
           ("en/rights", "Your rights"), ("en/cybersecurity", "Cybersecurity"), ("en/expats", "Expats"), ("en/tools", "Tools"), ("en/guides", "Guides"), ("en/countries", "Your country"), ("en/blog", "Blog")],
}
PROJECT = {"es": "proyecto", "en": "en/project"}
BLOG = ("blog", "en/blog")
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]


def fecha_txt(f, lang):
    y, m, d = (int(x) for x in f.split("-"))
    return f"{d} de {MESES[m - 1]} de {y}" if lang == "es" else f"{d} {MONTHS[m - 1]} {y}"
ALL_SECTIONS = {k for v in SECTIONS.values() for k, _ in v}

T = {
    "es": dict(top1="Información de seguros en español, con contexto local.", top2="Portal informativo · No vendemos seguros",
               menu="Menú", home="Inicio", toc="En esta página", rel="Relacionado", more="Sigue leyendo", read="Leer",
               resumen="En resumen", prevenir="Para prevenir", claim_t="¿Tienes un siniestro?",
               claim=lambda p: f'Mira <a href="{p}siniestros/">qué hacer paso a paso</a> y <a href="{p}derechos/reclamar-a-la-aseguradora/">cómo reclamar</a>.',
               meta=lambda p: (f'Actualizado el {UPDATED}. Escrito por <a href="{p}quien-esta-detras/">Alejandro Rosàs</a>. '
                               f'Información general sobre España salvo que se indique otro país; no es asesoramiento ni sustituye las condiciones de tu póliza. '
                               f'¿Has visto un error? Escríbenos a <a href="mailto:{MAIL}">{MAIL}</a>.'),
               other="English", locale="es_ES", net="De la misma red:",
               fdesc="Portal informativo para entender los seguros en español. Información general: no vendemos seguros, no comparamos aseguradoras ni damos asesoramiento individual.",
               f_explore="Explora", f_help="Encuentra ayuda",
               f1=[("seguros/", "Tipos de seguros"), ("seguros/obligatorios/", "Seguros obligatorios"), ("prevencion/", "Prevención de riesgos"), ("ciberseguridad/", "Ciberseguridad"), ("herramientas/", "Herramientas"), ("guias/", "Guías"), ("glosario/", "Glosario")],
               f2=[("siniestros/", "Qué hacer ante un siniestro"), ("derechos/", "Tus derechos como asegurado"), ("derechos/consorcio-de-compensacion-de-seguros/", "Consorcio de Compensación"), ("paises/", "Recursos oficiales por país"), ("preguntas-frecuentes/", "Preguntas frecuentes")],
               f3=[("quien-esta-detras/", "Quién está detrás"), ("criterio-editorial/", "Criterio editorial y transparencia"), ("aviso-legal/", "Aviso legal"), ("privacidad/", "Privacidad"), ("cookies/", "Cookies")],
               cookies="Configurar cookies",
               fnote=f"Actualizado el {UPDATED}. La información es general y no sustituye la lectura de tu póliza ni el consejo de un profesional. Las condiciones dependen de cada contrato y de cada país.",
               nf_t="Página no encontrada", nf_h="Esta página no existe.",
               nf_p='Puede que la dirección haya cambiado. Empieza por la <a href="/">portada</a>, los <a href="/seguros/">tipos de seguros</a> o <a href="/siniestros/">qué hacer ante un siniestro</a>.'),
    "en": dict(top1="Insurance explained in plain English, with local context.", top2="Information portal · We do not sell insurance",
               menu="Menu", home="Home", toc="On this page", rel="Related", more="Keep reading", read="Read",
               resumen="In brief", prevenir="Prevention", claim_t="Need to make a claim?",
               claim=lambda p: f'See <a href="{p}en/claims/">what to do step by step</a> and <a href="{p}en/rights/complaining-to-your-insurer/">how to complain</a>.',
               meta=lambda p: (f'Updated on 18 December 2026. Written by <a href="{p}en/about/">Alejandro Rosàs</a>. '
                               f'General information about Spain unless another country is stated; it is not advice and does not replace your policy terms. '
                               f'Spotted an error? Write to <a href="mailto:{MAIL}">{MAIL}</a>.'),
               other="Español", locale="en_GB", net="From the same network:",
               fdesc="An information portal to understand insurance, with a focus on Spain. General information only: we do not sell insurance, compare insurers or give individual advice.",
               f_explore="Explore", f_help="Get help",
               f1=[("en/insurance/", "Types of insurance"), ("en/insurance/compulsory-insurance/", "Compulsory insurance"), ("en/prevention/", "Risk prevention"), ("en/cybersecurity/", "Cybersecurity"), ("en/tools/", "Tools"), ("en/guides/", "Guides"), ("en/glossary/", "Glossary")],
               f2=[("en/claims/", "What to do after an incident"), ("en/rights/", "Your rights as a policyholder"), ("en/rights/insurance-compensation-consortium/", "Insurance Compensation Consortium"), ("en/countries/", "Official resources by country"), ("en/faq/", "FAQ")],
               f3=[("en/about/", "About us"), ("en/editorial-policy/", "Editorial policy and transparency"), ("en/legal-notice/", "Legal notice"), ("en/privacy/", "Privacy"), ("en/cookies/", "Cookies")],
               cookies="Cookie settings",
               fnote="Updated on 18 December 2026. This is general information and does not replace reading your policy or professional advice. Terms depend on each contract and each country.",
               nf_t="Page not found", nf_h="This page does not exist.",
               nf_p='The address may have changed. Start from the <a href="/en/">home page</a>, the <a href="/en/insurance/">types of insurance</a> or <a href="/en/claims/">what to do after an incident</a>.'),
}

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
    for fld in ("rel", "also"):
        if fld in meta:
            meta[fld] = [x.strip() for x in meta[fld].split(",") if x.strip()]
    meta.setdefault("orden", "50")
    return meta, body.strip()


def load():
    pages = {}
    for lang, base in (("es", SRC), ("en", SRC / "en")):
        pre = "" if lang == "es" else "en/"
        secs = [k for k, _ in SECTIONS[lang]] + [PROJECT[lang]]
        for sec in secs:
            d = base / sec[len(pre):]
            if not d.exists():
                continue
            for f in sorted(d.glob("*.md")):
                meta, body = parse(f)
                slug = f.stem
                if sec == PROJECT[lang]:
                    if slug == "_index":
                        continue
                    key, section = pre + slug, ""
                else:
                    key = sec if slug == "_index" else f"{sec}/{slug}"
                    section = sec
                meta.update(key=key, section=section, body=body, lang=lang)
                pages[key] = meta
        for f in sorted(base.glob("*.md")):
            meta, body = parse(f)
            key = (pre + f.stem) if f.stem != "index" else ("index" if lang == "es" else "en")
            meta.update(key=key, section="", body=body, lang=lang)
            pages[key] = meta
    # equivalencias entre idiomas
    for k, p in list(pages.items()):
        if p["lang"] == "en" and p.get("es") in pages:
            pages[p["es"]]["en"] = k
    return pages



# ---------------------------------------------------------------- fuentes y revisión

BOE = "https://www.boe.es/buscar/act.php?id="
LAWS = [  # (patrón, url, organismo)
    (r"(?:Ley|Law) 50/1980", BOE + "BOE-A-1980-22501", "dgsfp"),
    (r"Real Decreto Legislativo 8/2015", BOE + "BOE-A-2015-11724", "seg-social"),
    (r"Real Decreto-ley 28/2018", BOE + "BOE-A-2018-17992", "seg-social"),
    (r"(?:Ley|Law) 44/2003", BOE + "BOE-A-2003-21340", ""),
    (r"Real Decreto 607/1999|Royal Decree 607/1999", BOE + "BOE-A-1999-9655", "dgsfp"),
    (r"Real Decreto 849/1993|Royal Decree 849/1993", BOE + "BOE-A-1993-16129", ""),
    (r"Real Decreto Legislativo 1/2010", BOE + "BOE-A-2010-10544", ""),
    (r"Real Decreto Legislativo 1/2007", BOE + "BOE-A-2007-20555", ""),
    (r"(?:Ley|Law) 87/1978", BOE + "BOE-A-1979-870", ""),
    (r"(?:Ley|Law) 15/2009", BOE + "BOE-A-2009-18004", ""),
    (r"Real Decreto 892/2024", BOE + "BOE-A-2024-18614", ""),
    (r"Real Decreto Legislativo 8/2004|Royal Legislative Decree 8/2004", BOE + "BOE-A-2004-18911", "dgsfp"),
    (r"Real Decreto 517/2024|Royal Decree 517/2024", BOE + "BOE-A-2024-11377", "dgsfp"),
    (r"Real Decreto 1155/2024|Royal Decree 1155/2024", BOE + "BOE-A-2024-24099", "dgsfp"),
    (r"Ley 26/2007|Law 26/2007", BOE + "BOE-A-2007-18475", "dgsfp"),
    (r"Ley 5/2019|Law 5/2019", BOE + "BOE-A-2019-3814", "bde"),
    (r"Ley 13/1996|Law 13/1996", BOE + "BOE-A-1996-29117", "aeat"),
    (r"Real Decreto Legislativo 2/2015|Royal Legislative Decree 2/2015", BOE + "BOE-A-2015-11430", ""),
    (r"Ley 43/2003|Law 43/2003", BOE + "BOE-A-2003-21339", ""),
    (r"Ley 41/2002|Law 41/2002", BOE + "BOE-A-2002-22188", ""),
    (r"Real Decreto Legislativo 6/2015|Royal Legislative Decree 6/2015", BOE + "BOE-A-2015-11722", ""),
    (r"Código Penal|Criminal Code", BOE + "BOE-A-1995-25444", ""),
    (r"Ley 1/2000|Law 1/2000", BOE + "BOE-A-2000-323", ""),
    (r"Real Decreto-ley 19/2018|Royal Decree-Law 19/2018", BOE + "BOE-A-2018-16036", "bde"),
    (r"Ley 39/2015|Law 39/2015", BOE + "BOE-A-2015-10565", ""),
    (r"Ley 40/2015|Law 40/2015", BOE + "BOE-A-2015-10566", ""),
    (r"Ley 24/2013|Law 24/2013", BOE + "BOE-A-2013-13645", "dgsfp"),
    (r"Ley 29/1987|Law 29/1987", BOE + "BOE-A-1987-28141", "dgsfp"),
    (r"Ley 9/2017|Law 9/2017", BOE + "BOE-A-2017-12902", "dgsfp"),
    (r"Real Decreto Legislativo 7/2004|Royal Legislative Decree 7/2004", BOE + "BOE-A-2004-18910", "ccs"),
    (r"Real Decreto 300/2004|Royal Decree 300/2004", BOE + "BOE-A-2004-3373", "ccs"),
    (r"Real Decreto 63/1994|Royal Decree 63/1994", BOE + "BOE-A-1994-3565", "dgsfp"),
    (r"Real Decreto-ley 5/2023|Royal Decree-law 5/2023", BOE + "BOE-A-2023-15135", "dgsfp"),
    (r"Real Decreto-ley 3/2020|Royal Decree-law 3/2020", BOE + "BOE-A-2020-1651", "dgsfp"),
    (r"Orden ECO/734/2004", BOE + "BOE-A-2004-5290", "dgsfp"),
    (r"Orden ECC/2502/2012", BOE + "BOE-A-2012-14363", "dgsfp"),
    (r"(?:Ley|Law) 5/2019", BOE + "BOE-A-2019-3814", "bde"),
    (r"Real Decreto 716/2009|Royal Decree 716/2009", BOE + "BOE-A-2009-7352", "bde"),
    (r"(?:Ley|Law) 5/2025", BOE + "BOE-A-2025-15424", "dgsfp"),
    (r"(?:Ley|Law) 49/1960", BOE + "BOE-A-1960-10906", ""),
    (r"(?:Ley|Law) 22/2007", BOE + "BOE-A-2007-13411", "dgsfp"),
    (r"Código Civil|Civil Code", BOE + "BOE-A-1889-4763", ""),
    (r"(?:Ley|Law) 7/2023", BOE + "BOE-A-2023-7936", ""),
    (r"(?:Ley|Law) 50/1999", BOE + "BOE-A-1999-24419", ""),
    (r"(?:Ley|Law) 39/2006", BOE + "BOE-A-2006-21990", ""),
    (r"(?:Ley|Law) 35/2006", BOE + "BOE-A-2006-20764", ""),
    (r"(?:Ley|Law) 31/1995", BOE + "BOE-A-1995-24292", ""),
    (r"(?:Ley|Law) 29/1994", BOE + "BOE-A-1994-26003", ""),
    (r"(?:Ley|Law) 20/2015", BOE + "BOE-A-2015-7897", "dgsfp"),
    (r"(?:Ley|Law) 2/1974", BOE + "BOE-A-1974-289", ""),
    (r"(?:Ley|Law) 15/2022", BOE + "BOE-A-2022-11589", ""),
    (r"(?:Ley|Law) 38/1999", BOE + "BOE-A-1999-21567", ""),
    (r"Reglamento General de Protección de Datos|General Data Protection Regulation", "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32016R0679", ""),
]
ORGS = {
    "dgsfp": ("Dirección General de Seguros y Fondos de Pensiones", "Directorate General of Insurance and Pension Funds (DGSFP)", "https://dgsfp.mineco.gob.es/"),
    "ccs": ("Consorcio de Compensación de Seguros", "Insurance Compensation Consortium (Consorcio)", "https://www.consorseguros.es/"),
    "seg-social": ("Seguridad Social", "Spanish Social Security", "https://www.seg-social.es/"),
    "bde": ("Banco de España (Portal del Cliente Bancario)", "Banco de España (Bank Customer Portal)", "https://clientebancario.bde.es/"),
    "aeat": ("Agencia Tributaria", "Spanish Tax Agency (AEAT)", "https://sede.agenciatributaria.gob.es/"),
}
REVIEWED = "2026-12-18"


def sources(body, lang):
    m = re.search(r"^## (Fuentes|Sources)\s*$", body, re.M)
    if not m:
        return body
    start = m.end()
    nxt = re.search(r"^## ", body[start:], re.M)
    end = start + nxt.start() if nxt else len(body)
    sec = body[start:end]
    orgs = []
    out = []
    for line in sec.split("\n"):
        if re.match(r"^\d+\. ", line) and "](" not in line.split(":", 1)[0]:
            for pat, url, org in LAWS:
                mm = re.search(pat, line)
                if mm and "](" + url not in line:
                    line = line[:mm.start()] + f"[{mm.group(0)}]({url})" + line[mm.end():]
                    if org and org not in orgs:
                        orgs.append(org)
            if "](https://www.boe.es" in line or "](https://eur-lex" in line:
                line = line.replace(" (BOE).", ".").replace(" (BOE)", "")
        for k, v in ORGS.items():
            if v[2] in line and k not in orgs:
                orgs.append(k)
        out.append(line)
    if not orgs:
        orgs = ["dgsfp"]
    es = lang == "es"
    org_txt = "; ".join(f"[{ORGS[o][0 if es else 1]}]({ORGS[o][2]})" for o in orgs)
    if es:
        title = "## Fuentes y revisión"
        intro = "Normativa aplicable (los enlaces llevan al texto consolidado oficial del BOE):"
        review = ("\n\n**Revisión**\n\n"
                  f"- **País de aplicación:** España.\n"
                  f"- **Organismo de referencia:** {org_txt}.\n"
                  f"- **Autor del contenido:** Alejandro Rosàs Navarro, médico de familia y epidemiólogo.\n"
                  f"- **Última revisión:** 18 de diciembre de 2026.\n"
                  f"- **Revisión jurídica:** este texto no lo ha revisado un abogado. Es información general basada en la normativa citada, no asesoramiento jurídico, y lo que diga tu póliza prevalece. Si hay mucho en juego, consulta con un abogado, la OMIC o una asociación de consumidores.\n")
    else:
        title = "## Sources and review"
        intro = "Applicable law (links go to the official consolidated text in the BOE, Spain's official gazette):"
        review = ("\n\n**Review**\n\n"
                  f"- **Applicable jurisdiction:** Spain.\n"
                  f"- **Reference body:** {org_txt}.\n"
                  f"- **Author:** Alejandro Rosàs Navarro, family doctor and epidemiologist.\n"
                  f"- **Last reviewed:** 18 December 2026.\n"
                  f"- **Legal review:** this text has not been reviewed by a lawyer. It is general information based on the law cited, not legal advice, and your policy wording prevails. If a lot is at stake, ask a lawyer, your local consumer office (OMIC) or a consumer association.\n")
    new = "\n\n" + intro + "\n" + "\n".join(out).rstrip() + review + "\n"
    return body[:m.start()] + title + new + body[end:]


# ---------------------------------------------------------------- Markdown

BOX = {"resumen": "summary", "alerta": "box box-alerta", "clave": "box box-clave", "prevenir": "box box-prevenir"}


def slugify(s):
    import unicodedata
    s = unicodedata.normalize("NFD", re.sub(r"<[^>]+>", "", s)).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def md(text, depth, lang):
    t = T[lang]
    def box(m):
        kind, inner = m.group(1), m.group(2)
        cls = BOX.get(kind, "box")
        title = {"resumen": t["resumen"], "prevenir": t["prevenir"]}.get(kind, "")
        head = f'<div class="eyebrow">{title}</div>' if title else ""
        return f'\n<div class="{cls}" markdown="1">\n{head}\n\n{inner}\n\n</div>\n'
    text = re.sub(r"^::: *(\w+)\s*\n(.*?)\n:::\s*$", box, text, flags=re.S | re.M)
    h = markdown.markdown(text, extensions=["tables", "attr_list", "sane_lists", "md_in_html", "toc"],
                          extension_configs={"toc": {"slugify": lambda s, sep: slugify(s)}})
    h = re.sub(r"<table>", '<div class="tablewrap"><table>', h).replace("</table>", "</table></div>")
    pre = "../" * depth
    h = re.sub(r'href="/([^"]*)"', lambda m: f'href="{pre}{m.group(1)}"', h)
    h = re.sub(r'href="(https?://[^"]+)"', r'href="\1" rel="noopener"', h)
    return h


def toc(body_html, lang):
    items = re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', body_html)
    if len(items) < 3 or len(items) > 14:
        return ""
    lis = "".join(f'<li><a href="#{i}">{re.sub("<[^>]+>", "", x)}</a></li>' for i, x in items)
    return f'<div class="card"><h3>{T[lang]["toc"]}</h3><ol>{lis}</ol></div>'


# ---------------------------------------------------------------- plantilla

def url_of(key):
    return "" if key == "index" else f"{key}/"


def P(depth):
    return depth if isinstance(depth, str) else "../" * depth


def head(page, depth, extra_ld=None):
    pre, lang, key = P(depth), page["lang"], page["key"]
    title, desc = page["title"], page["desc"]
    canon = f"{SITE}/{url_of(key)}"
    full = f"{title} · {NAME}" if key not in ("index", "en") else ("Seguros en España explicados: coberturas y derechos · prevenir.si" if lang == "es" else "Insurance in Spain explained: cover and rights · prevenir.si")
    ld = [{"@context": "https://schema.org", "@type": "WebSite", "name": NAME, "url": SITE + "/", "inLanguage": lang}]
    if extra_ld:
        ld += extra_ld
    alt = ""
    other = page.get("en") if lang == "es" else page.get("es")
    if other:
        es_url = f"{SITE}/{url_of(key if lang == 'es' else other)}"
        en_url = f"{SITE}/{url_of(other if lang == 'es' else key)}"
        alt = (f'<link rel="alternate" hreflang="es" href="{es_url}"><link rel="alternate" hreflang="en" href="{en_url}">'
               f'<link rel="alternate" hreflang="x-default" href="{es_url}">')
    ga = f'<script>window.GA_ID="{GA_ID}"</script>' if GA_ID else ""
    return f"""<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(full)}</title><meta name="description" content="{esc(desc)}"><link rel="canonical" href="{canon}">{alt}
<meta property="og:type" content="website"><meta property="og:title" content="{esc(full)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{canon}"><meta property="og:locale" content="{T[lang]['locale']}"><meta property="og:image" content="{SITE}/assets/og-prevenir.png">
<link rel="icon" href="{pre}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="{pre}assets/site.css?v={VER}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>{ga}
</head><body>"""


def home_of(lang, pre):
    return (pre or "./") if lang == "es" else f"{pre}en/"


def header(page, depth):
    pre, lang, t = P(depth), page["lang"], T[page["lang"]]
    cur = page["section"]
    links = "".join(f'<a href="{pre}{s}/"{" aria-current=page" if s == cur else ""}>{n}</a>' for s, n in SECTIONS[lang])
    other = page.get("en") if lang == "es" else page.get("es")
    if not other:
        other = "en" if lang == "es" else "index"
    sw = f'<a class="lang" href="{pre}{url_of(other)}" hreflang="{"en" if lang == "es" else "es"}" lang="{"en" if lang == "es" else "es"}">{t["other"]}</a>'
    tag = TAGLINE if lang == "es" else "Insurance, made clear"
    return f"""<a class="skip" href="#main">{'Saltar al contenido' if lang == 'es' else 'Skip to content'}</a>
<div class="top" role="region" aria-label="{"Aviso" if lang == "es" else "Notice"}"><div class="wrap"><span>{t['top1']}</span><span>{t['top2']} · {sw}</span></div></div>
<header><div class="wrap bar"><a class="brand" href="{home_of(lang, pre)}">prevenir<span>.si</span><small>{tag}</small></a><nav id="nav">{links}<a class="lang-m" href="{pre}{url_of(other)}">{t['other']}</a></nav><button class="search-btn" id="searchOpen" type="button" data-pre="{pre}" aria-label="{'Buscar en la web' if lang == 'es' else 'Search the site'}"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>{'Buscar' if lang == 'es' else 'Search'}</span><kbd>/</kbd></button><button class="menu" id="menu" aria-controls="nav" aria-expanded="false">{t['menu']}</button></div></header>"""


def footer(page, depth):
    pre, lang, t = P(depth), page["lang"], T[page["lang"]]
    net = "".join(f'<a href="{u}" rel="noopener" title="{esc(d)}">{n}</a>' for n, u, d in NETWORK)
    ga_btn = f'<button data-cookies>{t["cookies"]}</button>' if GA_ID else ""
    lk = lambda items: "".join(f'<a href="{pre}{u}">{n}</a>' for u, n in items)
    tag = TAGLINE if lang == "es" else "Insurance, made clear"
    return f"""<footer class="footer"><div class="wrap"><div class="footer-grid"><div><a class="brand" href="{home_of(lang, pre)}">prevenir<span>.si</span><small>{tag}</small></a><p style="margin-top:20px;max-width:390px">{t['fdesc']}</p><p style="margin-top:14px">{t['net']}</p><div class="network">{net}</div></div>
<div><h3>{t['f_explore']}</h3>{lk(t['f1'])}</div>
<div><h3>{t['f_help']}</h3>{lk(t['f2'])}</div></div>
<div class="footer-bottom"><div class="legal-links">{lk(t['f3'])}{ga_btn}</div>
<p style="margin-top:18px">{t['fnote']}</p></div></div></footer>
<script src="{pre}assets/site.js?v={VER}"></script>"""


def crumbs(page, pages, depth):
    pre, lang = P(depth), page["lang"]
    parts = [f'<a href="{home_of(lang, pre)}">{T[lang]["home"]}</a>']
    sec = page["section"]
    if sec and page["key"] != sec and sec in pages:
        parts.append(f'<a href="{pre}{sec}/">{esc(pages[sec].get("short", pages[sec]["title"]))}</a>')
    parts.append(f'<span>{esc(page.get("short", page["title"]))}</span>')
    return '<div class="wrap crumbs">' + " › ".join(parts) + "</div>"


# Fotos (Unsplash, licencia libre, sin créditos visibles), por clave en castellano
IMG = {
    "blog/2026-12-19-viajar-en-coche-en-navidad-nieve-y-cadenas": "p/blog-viajar-en-coche-nieve",
    "blog/2026-12-18-compras-de-navidad-sin-sustos": "p/blog-compras-de-navidad",
    "seguros": "portada",
    "siniestros": "siniestros",
    "prevencion": "prevencion",
    "derechos": "derechos",
    "extranjeros": "p/extr-index",
    "extranjeros/seguro-de-hogar-al-comprar-vivienda": "p/extr-seguro-de-hogar-al-comprar-vivienda",
    "extranjeros/seguro-de-coche-para-residentes-extranjeros": "p/extr-seguro-de-coche-para-residentes-extranjeros",
    "extranjeros/seguro-de-salud-privado-para-extranjeros": "p/extr-seguro-de-salud-privado-para-extranjeros",
    "extranjeros/seguros-exigidos-para-la-residencia": "p/extr-seguros-exigidos-para-la-residencia",
    "extranjeros/pensionistas-britanicos-en-espana": "p/extr-pensionistas-britanicos-en-espana",
    "extranjeros/cancelar-seguros-al-irse-de-espana": "p/extr-cancelar-seguros-al-irse-de-espana",
    "extranjeros/seguro-de-vivienda-vacacional": "p/extr-seguro-de-vivienda-vacacional",
    "extranjeros/reclamar-tras-una-inundacion": "p/extr-reclamar-tras-una-inundacion",
    "extranjeros/seguro-de-viaje-para-visitar-espana": "p/extr-seguro-de-viaje-para-visitar-espana",
    "extranjeros/entender-un-contrato-de-seguro-espanol": "p/extr-entender-un-contrato-de-seguro-espanol",
    "ciberseguridad/compras-online-seguras": "p/cibe-compras-online-seguras",
    "ciberseguridad/copias-de-seguridad": "p/cibe-copias-de-seguridad",
    "ciberseguridad/denunciar-un-ciberdelito": "p/cibe-denunciar-un-ciberdelito",
    "ciberseguridad/estafas-con-bizum-y-pagos-moviles": "p/cibe-estafas-con-bizum-y-pagos-moviles",
    "ciberseguridad/estafas-en-alquiler-de-vivienda": "p/cibe-estafas-en-alquiler-de-vivienda",
    "ciberseguridad/estafas-romanticas": "p/cibe-estafas-romanticas",
    "ciberseguridad/inversiones-falsas-y-criptoestafas": "p/cibe-inversiones-falsas-y-criptoestafas",
    "ciberseguridad/ofertas-de-empleo-falsas": "p/cibe-ofertas-de-empleo-falsas",
    "ciberseguridad/proteger-a-los-mayores-en-internet": "p/cibe-proteger-a-los-mayores-en-internet",
    "ciberseguridad/que-hacer-tras-un-hackeo": "p/cibe-que-hacer-tras-un-hackeo",
    "ciberseguridad/redes-sociales-y-privacidad": "p/cibe-redes-sociales-y-privacidad",
    "ciberseguridad/seguro-de-ciberriesgos-para-familias": "p/cibe-seguro-de-ciberriesgos-para-familias",
    "ciberseguridad/sextorsion-y-chantajes": "p/cibe-sextorsion-y-chantajes",
    "ciberseguridad/suplantacion-de-identidad": "p/cibe-suplantacion-de-identidad",
    "ciberseguridad/virus-y-ransomware": "p/cibe-virus-y-ransomware",
    "derechos/accion-directa-del-perjudicado": "p/dere-accion-directa-del-perjudicado",
    "derechos/agente-o-corredor-de-seguros": "p/dere-agente-o-corredor-de-seguros",
    "derechos/agravacion-y-disminucion-del-riesgo": "p/dere-agravacion-y-disminucion-del-riesgo",
    "derechos/alcohol-drogas-y-derecho-de-repeticion": "p/dere-alcohol-drogas-y-derecho-de-repeticion",
    "derechos/amortizar-la-hipoteca-y-los-seguros": "p/dere-amortizar-la-hipoteca-y-los-seguros",
    "derechos/arbitraje-de-consumo": "p/dere-arbitraje-de-consumo",
    "derechos/aseguradoras-extranjeras": "p/dere-aseguradoras-extranjeras",
    "derechos/beneficiarios-del-seguro-de-vida": "p/dere-beneficiarios-del-seguro-de-vida",
    "derechos/bonus-malus-y-siniestros": "p/dere-bonus-malus-y-siniestros",
    "derechos/buscar-seguros-de-vida-de-un-fallecido": "p/dere-buscar-seguros-de-vida-de-un-fallecido",
    "derechos/certificado-de-siniestralidad": "p/dere-certificado-de-siniestralidad",
    "derechos/clausulas-limitativas": "p/dere-clausulas-limitativas",
    "derechos/coberturas-del-seguro-obligatorio-del-coche": "p/dere-coberturas-del-seguro-obligatorio-del-coche",
    "derechos/cobrar-el-seguro-por-incapacidad": "p/dere-cobrar-el-seguro-por-incapacidad",
    "derechos/conductor-no-declarado": "p/dere-conductor-no-declarado",
    "derechos/consorcio-de-compensacion-de-seguros": "p/dere-consorcio-de-compensacion-de-seguros",
    "derechos/cuestionario-de-salud-y-olvido-oncologico": "p/dere-cuestionario-de-salud-y-olvido-oncologico",
    "derechos/dar-de-baja-un-seguro": "p/dere-dar-de-baja-un-seguro",
    "derechos/derechos-en-el-seguro-de-decesos": "p/dere-derechos-en-el-seguro-de-decesos",
    "derechos/desgravar-seguros-en-la-renta": "p/dere-desgravar-seguros-en-la-renta",
    "derechos/desistimiento-y-contratacion-a-distancia": "p/dere-desistimiento-y-contratacion-a-distancia",
    "derechos/divorcio-y-seguros": "p/dere-divorcio-y-seguros",
    "derechos/exagerar-un-siniestro": "p/dere-exagerar-un-siniestro",
    "derechos/garantia-legal-y-seguros-de-aparatos": "p/dere-garantia-legal-y-seguros-de-aparatos",
    "derechos/hipoteca-y-seguros-vinculados": "p/dere-hipoteca-y-seguros-vinculados",
    "derechos/impago-de-la-prima": "p/dere-impago-de-la-prima",
    "derechos/impuestos-en-los-seguros": "p/dere-impuestos-en-los-seguros",
    "derechos/informacion-y-entrega-de-la-poliza": "p/dere-informacion-y-entrega-de-la-poliza",
    "derechos/la-aseguradora-no-renueva-mi-seguro": "p/dere-la-aseguradora-no-renueva-mi-seguro",
    "derechos/libre-eleccion-de-abogado": "p/dere-libre-eleccion-de-abogado",
    "derechos/no-discriminacion-por-salud": "p/dere-no-discriminacion-por-salud",
    "derechos/pago-de-la-indemnizacion-y-peritaje": "p/dere-pago-de-la-indemnizacion-y-peritaje",
    "derechos/peritaje-contradictorio": "p/dere-peritaje-contradictorio",
    "derechos/plazos-para-reclamar": "p/dere-plazos-para-reclamar",
    "derechos/reclamar-a-la-aseguradora": "p/dere-reclamar-a-la-aseguradora",
    "derechos/reclamar-en-el-juzgado-sin-abogado": "p/dere-reclamar-en-el-juzgado-sin-abogado",
    "derechos/rescate-reduccion-y-anticipos": "p/dere-rescate-reduccion-y-anticipos",
    "derechos/retrasos-y-cancelaciones-de-vuelos": "p/dere-retrasos-y-cancelaciones-de-vuelos",
    "derechos/seguro-colectivo-de-empresa": "p/dere-seguro-colectivo-de-empresa",
    "derechos/seguro-de-vida-errores-en-el-cuestionario": "p/dere-seguro-de-vida-errores-en-el-cuestionario",
    "derechos/seguro-de-vida-y-sucesiones": "p/dere-seguro-de-vida-y-sucesiones",
    "derechos/seguro-de-vida-y-suicidio": "p/dere-seguro-de-vida-y-suicidio",
    "derechos/seguro-obligatorio-de-viajeros": "p/dere-seguro-obligatorio-de-viajeros",
    "derechos/seguros-de-tarjetas-y-cuentas": "p/dere-seguros-de-tarjetas-y-cuentas",
    "derechos/si-tu-aseguradora-quiebra": "p/dere-si-tu-aseguradora-quiebra",
    "derechos/sobreseguro": "p/dere-sobreseguro",
    "derechos/subrogacion-de-la-aseguradora": "p/dere-subrogacion-de-la-aseguradora",
    "derechos/tomador-asegurado-y-beneficiario": "p/dere-tomador-asegurado-y-beneficiario",
    "derechos/tus-datos-personales-y-el-seguro": "p/dere-tus-datos-personales-y-el-seguro",
    "derechos/vender-un-bien-asegurado": "p/dere-vender-un-bien-asegurado",
    "guias/ahorrar-en-seguros": "p/guia-ahorrar-en-seguros",
    "guias/antes-de-renovar": "p/guia-antes-de-renovar",
    "guias/casarse-o-pareja-de-hecho": "p/guia-casarse-o-pareja-de-hecho",
    "guias/como-leer-una-poliza": "p/guia-como-leer-una-poliza",
    "guias/comparar-seguros-de-coche": "p/guia-comparar-seguros-de-coche",
    "guias/comparar-seguros-de-hogar": "p/guia-comparar-seguros-de-hogar",
    "guias/comparar-seguros-de-salud": "p/guia-comparar-seguros-de-salud",
    "guias/comparar-seguros-de-vida": "p/guia-comparar-seguros-de-vida",
    "guias/comprar-casa-siendo-no-residente": "p/guia-comprar-casa-siendo-no-residente",
    "guias/comprar-una-vivienda": "p/guia-comprar-una-vivienda",
    "guias/conducir-con-permiso-extranjero": "p/guia-conducir-con-permiso-extranjero",
    "guias/cuidar-a-un-familiar-mayor": "p/guia-cuidar-a-un-familiar-mayor",
    "guias/documentos-que-conviene-guardar": "p/guia-documentos-que-conviene-guardar",
    "guias/emprender-un-negocio": "p/guia-emprender-un-negocio",
    "guias/enfermedades-preexistentes": "p/guia-enfermedades-preexistentes",
    "guias/exclusion-por-edad-seguro-medico": "p/guia-exclusion-por-edad-seguro-medico",
    "guias/familia-monoparental": "p/guia-familia-monoparental",
    "guias/familias-reconstituidas": "p/guia-familias-reconstituidas",
    "guias/hijo-con-discapacidad": "p/guia-hijo-con-discapacidad",
    "guias/hijos-estudiando-fuera": "p/guia-hijos-estudiando-fuera",
    "guias/hipoteca-elegir-y-cambiar-seguros": "p/guia-hipoteca-elegir-y-cambiar-seguros",
    "guias/indemnizacion-inferior-al-dano": "p/guia-indemnizacion-inferior-al-dano",
    "guias/independizarse": "p/guia-independizarse",
    "guias/infraseguro-y-regla-proporcional": "p/guia-infraseguro-y-regla-proporcional",
    "guias/jubilados-europeos-en-espana": "p/guia-jubilados-europeos-en-espana",
    "guias/letra-pequena-clausulas-a-revisar": "p/guia-letra-pequena-clausulas-a-revisar",
    "guias/llegar-a-espana-que-seguros": "p/guia-llegar-a-espana-que-seguros",
    "guias/mascota-nueva": "p/guia-mascota-nueva",
    "guias/mediadores-y-comparadores": "p/guia-mediadores-y-comparadores",
    "guias/mi-seguro-no-quiere-pagar": "p/guia-mi-seguro-no-quiere-pagar",
    "guias/mudanza-y-seguros": "p/guia-mudanza-y-seguros",
    "guias/nomadas-digitales-y-visados": "p/guia-nomadas-digitales-y-visados",
    "guias/plazo-para-indemnizar": "p/guia-plazo-para-indemnizar",
    "guias/preguntas-antes-de-contratar": "p/guia-preguntas-antes-de-contratar",
    "guias/seguros-a-lo-largo-de-la-vida": "p/guia-seguros-a-lo-largo-de-la-vida",
    "guias/seguros-duplicados": "p/guia-seguros-duplicados",
    "guias/seguros-para-abogados-y-asesores": "p/guia-seguros-para-abogados-y-asesores",
    "guias/seguros-para-agricultores": "p/guia-seguros-para-agricultores",
    "guias/seguros-para-autonomos": "p/guia-seguros-para-autonomos",
    "guias/seguros-para-construccion-y-reformas": "p/guia-seguros-para-construccion-y-reformas",
    "guias/seguros-para-docentes": "p/guia-seguros-para-docentes",
    "guias/seguros-para-hosteleria": "p/guia-seguros-para-hosteleria",
    "guias/seguros-para-jubilados": "p/guia-seguros-para-jubilados",
    "guias/seguros-para-sanitarios": "p/guia-seguros-para-sanitarios",
    "guias/seguros-para-taxi-y-vtc": "p/guia-seguros-para-taxi-y-vtc",
    "guias/seguros-para-tiendas-online": "p/guia-seguros-para-tiendas-online",
    "guias/seguros-para-transportistas": "p/guia-seguros-para-transportistas",
    "guias/subida-del-precio-del-seguro": "p/guia-subida-del-precio-del-seguro",
    "guias/teletrabajo-y-seguros": "p/guia-teletrabajo-y-seguros",
    "guias/tener-un-bebe": "p/guia-tener-un-bebe",
    "prevencion/aglomeraciones-y-eventos": "p/prev-aglomeraciones-y-eventos",
    "prevencion/agua-e-incendios-en-casa": "p/prev-agua-e-incendios-en-casa",
    "prevencion/ahogamientos-y-piscinas": "p/prev-ahogamientos-y-piscinas",
    "prevencion/ahorro-de-agua-y-sequia": "p/prev-ahorro-de-agua-y-sequia",
    "prevencion/alcohol-y-drogas-al-volante": "p/prev-alcohol-y-drogas-al-volante",
    "prevencion/alquiler-vacacional-y-huespedes": "p/prev-alquiler-vacacional-y-huespedes",
    "prevencion/apagones": "p/prev-apagones",
    "prevencion/atracos-en-comercios": "p/prev-atracos-en-comercios",
    "prevencion/baterias-de-litio-y-patinetes": "p/prev-baterias-de-litio-y-patinetes",
    "prevencion/bici-y-patinete-en-ciudad": "p/prev-bici-y-patinete-en-ciudad",
    "prevencion/botiquin-de-casa": "p/prev-botiquin-de-casa",
    "prevencion/bricolaje-seguro": "p/prev-bricolaje-seguro",
    "prevencion/caidas-y-accidentes-en-casa": "p/prev-caidas-y-accidentes-en-casa",
    "prevencion/calefaccion-y-monoxido": "p/prev-calefaccion-y-monoxido",
    "prevencion/camping-y-autocaravana": "p/prev-camping-y-autocaravana",
    "prevencion/casa-vacia-en-vacaciones": "p/prev-casa-vacia-en-vacaciones",
    "prevencion/ciberseguridad-para-pymes": "p/prev-ciberseguridad-para-pymes",
    "prevencion/coche-electrico-y-carga": "p/prev-coche-electrico-y-carga",
    "prevencion/cocina-segura": "p/prev-cocina-segura",
    "prevencion/conducir-con-lluvia-y-niebla": "p/prev-conducir-con-lluvia-y-niebla",
    "prevencion/contrasenas-y-doble-factor": "p/prev-contrasenas-y-doble-factor",
    "prevencion/detectores-de-humo": "p/prev-detectores-de-humo",
    "prevencion/empleados-de-hogar": "p/prev-empleados-de-hogar",
    "prevencion/estafas-digitales": "p/prev-estafas-digitales",
    "prevencion/fatiga-y-sueno-al-volante": "p/prev-fatiga-y-sueno-al-volante",
    "prevencion/gas-butano-y-natural": "p/prev-gas-butano-y-natural",
    "prevencion/incendios-en-el-local": "p/prev-incendios-en-el-local",
    "prevencion/incendios-forestales": "p/prev-incendios-forestales",
    "prevencion/instalacion-electrica-segura": "p/prev-instalacion-electrica-segura",
    "prevencion/inundaciones-y-temporales": "p/prev-inundaciones-y-temporales",
    "prevencion/llamadas-y-sms-falsos": "p/prev-llamadas-y-sms-falsos",
    "prevencion/mantenimiento-del-coche-e-itv": "p/prev-mantenimiento-del-coche-e-itv",
    "prevencion/mantenimiento-del-edificio": "p/prev-mantenimiento-del-edificio",
    "prevencion/mascotas-en-verano-y-viajes": "p/prev-mascotas-en-verano-y-viajes",
    "prevencion/mayores-al-volante": "p/prev-mayores-al-volante",
    "prevencion/menores-en-internet": "p/prev-menores-en-internet",
    "prevencion/mochila-de-emergencia": "p/prev-mochila-de-emergencia",
    "prevencion/moto-segura": "p/prev-moto-segura",
    "prevencion/movil-robado-o-perdido": "p/prev-movil-robado-o-perdido",
    "prevencion/negocio-y-comercio": "p/prev-negocio-y-comercio",
    "prevencion/nieve-y-hielo": "p/prev-nieve-y-hielo",
    "prevencion/ninos-en-el-coche": "p/prev-ninos-en-el-coche",
    "prevencion/olas-de-calor": "p/prev-olas-de-calor",
    "prevencion/perros-potencialmente-peligrosos": "p/prev-perros-potencialmente-peligrosos",
    "prevencion/plagas-y-termitas": "p/prev-plagas-y-termitas",
    "prevencion/prevenir-la-ocupacion": "p/prev-prevenir-la-ocupacion",
    "prevencion/primeros-auxilios-basicos": "p/prev-primeros-auxilios-basicos",
    "prevencion/revisiones-de-salud-preventivas": "p/prev-revisiones-de-salud-preventivas",
    "prevencion/riesgos-laborales-autonomos": "p/prev-riesgos-laborales-autonomos",
    "prevencion/robos-en-casa": "p/prev-robos-en-casa",
    "prevencion/robos-en-el-coche": "p/prev-robos-en-el-coche",
    "prevencion/salud-en-viajes": "p/prev-salud-en-viajes",
    "prevencion/seguridad-en-la-montana": "p/prev-seguridad-en-la-montana",
    "prevencion/seguridad-infantil-en-casa": "p/prev-seguridad-infantil-en-casa",
    "prevencion/seguridad-vial": "p/prev-seguridad-vial",
    "prevencion/terremotos": "p/prev-terremotos",
    "prevencion/timos-en-la-puerta": "p/prev-timos-en-la-puerta",
    "prevencion/tormentas-y-rayos": "p/prev-tormentas-y-rayos",
    "prevencion/viajar-seguro": "p/prev-viajar-seguro",
    "prevencion/wifi-y-dispositivos-del-hogar": "p/prev-wifi-y-dispositivos-del-hogar",
    "seguros/accidentes": "p/segu-accidentes",
    "seguros/accidentes-deportivos": "p/segu-accidentes-deportivos",
    "seguros/administradores-y-directivos": "p/segu-administradores-y-directivos",
    "seguros/agrario": "p/segu-agrario",
    "seguros/ahorro-y-modalidades-de-vida": "p/segu-ahorro-y-modalidades-de-vida",
    "seguros/alquiler-e-impago": "p/segu-alquiler-e-impago",
    "seguros/autocaravanas-y-caravanas": "p/segu-autocaravanas-y-caravanas",
    "seguros/baja-laboral-autonomos": "p/segu-baja-laboral-autonomos",
    "seguros/bicicletas-y-movilidad-personal": "p/segu-bicicletas-y-movilidad-personal",
    "seguros/cancelacion-de-viaje": "p/segu-cancelacion-de-viaje",
    "seguros/caucion-y-credito": "p/segu-caucion-y-credito",
    "seguros/ciberriesgos": "p/segu-ciberriesgos",
    "seguros/coche-y-moto": "p/segu-coche-y-moto",
    "seguros/comunidad-de-propietarios": "p/segu-comunidad-de-propietarios",
    "seguros/decenal-y-construccion": "p/segu-decenal-y-construccion",
    "seguros/decesos": "p/segu-decesos",
    "seguros/defensa-juridica": "p/segu-defensa-juridica",
    "seguros/dental": "p/segu-dental",
    "seguros/dependencia": "p/segu-dependencia",
    "seguros/drones": "p/segu-drones",
    "seguros/embarcaciones": "p/segu-embarcaciones",
    "seguros/eventos": "p/segu-eventos",
    "seguros/hogar": "p/segu-hogar",
    "seguros/hospitalizacion-y-subsidio": "p/segu-hospitalizacion-y-subsidio",
    "seguros/incapacidad-permanente": "p/segu-incapacidad-permanente",
    "seguros/maquinaria": "p/segu-maquinaria",
    "seguros/mascotas": "p/segu-mascotas",
    "seguros/movil-y-electronica": "p/segu-movil-y-electronica",
    "seguros/negocio-y-comercio": "p/segu-negocio-y-comercio",
    "seguros/obligatorios": "p/segu-obligatorios",
    "seguros/obras-de-arte-y-colecciones": "p/segu-obras-de-arte-y-colecciones",
    "seguros/proteccion-de-pagos": "p/segu-proteccion-de-pagos",
    "seguros/responsabilidad-civil-familiar-perros-y-caza": "p/segu-responsabilidad-civil-familiar-perros-y-caza",
    "seguros/responsabilidad-civil-medica": "p/segu-responsabilidad-civil-medica",
    "seguros/responsabilidad-civil-profesional": "p/segu-responsabilidad-civil-profesional",
    "seguros/responsabilidad-medioambiental": "p/segu-responsabilidad-medioambiental",
    "seguros/salud": "p/segu-salud",
    "seguros/salud-para-residencia-y-visados": "p/segu-salud-para-residencia-y-visados",
    "seguros/segunda-residencia": "p/segu-segunda-residencia",
    "seguros/seguro-escolar": "p/segu-seguro-escolar",
    "seguros/transporte-de-mercancias": "p/segu-transporte-de-mercancias",
    "seguros/vehiculos-clasicos": "p/segu-vehiculos-clasicos",
    "seguros/viaje": "p/segu-viaje",
    "seguros/vida": "p/segu-vida",
    "seguros/viviendas-turisticas": "p/segu-viviendas-turisticas",
    "siniestros/accidente-con-un-animal-en-la-carretera": "p/sini-accidente-con-un-animal-en-la-carretera",
    "siniestros/accidente-con-un-vehiculo-extranjero": "p/sini-accidente-con-un-vehiculo-extranjero",
    "siniestros/accidente-con-vehiculo-sin-seguro-o-a-la-fuga": "p/sini-accidente-con-vehiculo-sin-seguro-o-a-la-fuga",
    "siniestros/accidente-de-moto": "p/sini-accidente-de-moto",
    "siniestros/accidente-de-trabajo": "p/sini-accidente-de-trabajo",
    "siniestros/accidente-de-trafico": "p/sini-accidente-de-trafico",
    "siniestros/accidente-de-un-hijo-en-el-colegio": "p/sini-accidente-de-un-hijo-en-el-colegio",
    "siniestros/accidente-en-la-piscina": "p/sini-accidente-en-la-piscina",
    "siniestros/accidente-haciendo-deporte": "p/sini-accidente-haciendo-deporte",
    "siniestros/arbol-o-cornisa-sobre-el-coche": "p/sini-arbol-o-cornisa-sobre-el-coche",
    "siniestros/atencion-medica-en-el-extranjero": "p/sini-atencion-medica-en-el-extranjero",
    "siniestros/atropello-a-peaton-o-ciclista": "p/sini-atropello-a-peaton-o-ciclista",
    "siniestros/averia-de-caldera-o-electrodomestico": "p/sini-averia-de-caldera-o-electrodomestico",
    "siniestros/averia-o-pinchazo-en-carretera": "p/sini-averia-o-pinchazo-en-carretera",
    "siniestros/caida-de-una-persona-mayor": "p/sini-caida-de-una-persona-mayor",
    "siniestros/caida-en-la-via-publica": "p/sini-caida-en-la-via-publica",
    "siniestros/cancelar-un-viaje-por-enfermedad": "p/sini-cancelar-un-viaje-por-enfermedad",
    "siniestros/cerrajero-y-urgencias-del-hogar": "p/sini-cerrajero-y-urgencias-del-hogar",
    "siniestros/dano-por-una-atencion-sanitaria": "p/sini-dano-por-una-atencion-sanitaria",
    "siniestros/danos-a-un-coche-de-alquiler": "p/sini-danos-a-un-coche-de-alquiler",
    "siniestros/danos-causados-por-tus-hijos": "p/sini-danos-causados-por-tus-hijos",
    "siniestros/danos-electricos": "p/sini-danos-electricos",
    "siniestros/danos-en-una-vivienda-alquilada": "p/sini-danos-en-una-vivienda-alquilada",
    "siniestros/danos-por-obras-del-vecino": "p/sini-danos-por-obras-del-vecino",
    "siniestros/equipaje-perdido-o-danado": "p/sini-equipaje-perdido-o-danado",
    "siniestros/escape-de-gas-o-explosion": "p/sini-escape-de-gas-o-explosion",
    "siniestros/fallecimiento-de-un-familiar": "p/sini-fallecimiento-de-un-familiar",
    "siniestros/fraude-bancario-y-ciberestafa": "p/sini-fraude-bancario-y-ciberestafa",
    "siniestros/fuga-de-agua": "p/sini-fuga-de-agua",
    "siniestros/golpe-con-el-coche-aparcado": "p/sini-golpe-con-el-coche-aparcado",
    "siniestros/granizo-sobre-el-coche": "p/sini-granizo-sobre-el-coche",
    "siniestros/humedades-y-goteras": "p/sini-humedades-y-goteras",
    "siniestros/incendio": "p/sini-incendio",
    "siniestros/incendio-forestal-cerca-de-casa": "p/sini-incendio-forestal-cerca-de-casa",
    "siniestros/inundacion-y-temporal": "p/sini-inundacion-y-temporal",
    "siniestros/lesion-en-un-local-o-comercio": "p/sini-lesion-en-un-local-o-comercio",
    "siniestros/lesiones-en-un-accidente-de-trafico": "p/sini-lesiones-en-un-accidente-de-trafico",
    "siniestros/mascota-enferma-o-accidentada": "p/sini-mascota-enferma-o-accidentada",
    "siniestros/mi-perro-ha-mordido-o-causado-danos": "p/sini-mi-perro-ha-mordido-o-causado-danos",
    "siniestros/ocupacion-ilegal-de-la-vivienda": "p/sini-ocupacion-ilegal-de-la-vivienda",
    "siniestros/problemas-en-un-viaje": "p/sini-problemas-en-un-viaje",
    "siniestros/robo-del-coche-o-dentro-del-coche": "p/sini-robo-del-coche-o-dentro-del-coche",
    "siniestros/robo-en-casa": "p/sini-robo-en-casa",
    "siniestros/robo-en-trastero-o-garaje": "p/sini-robo-en-trastero-o-garaje",
    "siniestros/rotura-de-cristales": "p/sini-rotura-de-cristales",
    "siniestros/seguro-de-salud-rechaza-una-prueba": "p/sini-seguro-de-salud-rechaza-una-prueba",
    "siniestros/siniestro-en-el-negocio": "p/sini-siniestro-en-el-negocio",
    "siniestros/terremoto": "p/sini-terremoto",
    "siniestros/tiron-o-atraco-en-la-calle": "p/sini-tiron-o-atraco-en-la-calle",
    "siniestros/vandalismo-disturbios-y-terrorismo": "p/sini-vandalismo-disturbios-y-terrorismo"
}


def img_of(p):
    k = p["key"] if p["lang"] == "es" else p.get("es", "")
    return IMG.get(k)


def card(p, depth):
    pre = P(depth)
    im = img_of(p)
    pic = f'<img class="card-img" src="{pre}assets/img/{im}.webp?v={iv(im)}" alt="" loading="lazy" width="600" height="300">' if im else ""
    return (f'<a class="card link-card{" has-img" if im else ""}" href="{pre}{url_of(p["key"])}">{pic}<h3>{esc(p.get("short", p["title"]))}</h3>' +
            (f'<p class="post-date">{fecha_txt(p["fecha"], p["lang"])}</p>' if p.get("fecha") else "") + f'<p>{esc(p["desc"])}</p><span class="more">{T[p["lang"]]["read"]}</span></a>')


def children(pages, sec):
    return sorted([p for k, p in pages.items() if p["section"] == sec and k != sec],
                  key=lambda p: (int(p["orden"]), p["title"])) if sec not in BLOG else \
        sorted([p for k, p in pages.items() if p["section"] == sec and k != sec], key=lambda p: p.get("fecha", ""), reverse=True)


def render_page(page, pages):
    key, lang, t = page["key"], page["lang"], T[page["lang"]]
    depth = key.count("/") + 1
    pre = P(depth)
    body = md(sources(page["body"], lang), depth, lang)
    if page["section"] in ("extranjeros", "en/expats"):
        body = ('<div class="box box-clave juris-es"><p><strong>Applies to Spain only.</strong> This section explains Spanish rules for people who live in, move to, visit or own property in Spain. '
                'Insurance law and practice in the UK, Ireland, the US, Canada, Australia and other English-speaking countries are different: check them separately with your home insurer or regulator.</p></div>'
                if lang == "en" else
                '<div class="box box-clave juris-es"><p><strong>Solo para España.</strong> Esta sección explica las normas españolas para quien vive, se instala, viaja o tiene una vivienda en España. '
                'En otros países las leyes y la práctica del seguro son distintas: si te interesa otro país, consulta <a href="' + P(depth) + 'paises/">Tu país</a>.</p></div>') + body
    ld = []
    if page.get("faq") == "si":
        faqs = re.findall(r'<h3 id="[^"]+">(.*?\?)</h3>\s*<p>(.*?)</p>', body, re.S)
        if faqs:
            ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                {"@type": "Question", "name": re.sub("<[^>]+>", "", q), "acceptedAnswer": {"@type": "Answer", "text": re.sub("<[^>]+>", "", a)}} for q, a in faqs]})
    ld.append({"@context": "https://schema.org", "@type": "Article", "headline": page["title"], "description": page["desc"],
               "inLanguage": lang, "dateModified": page.get("fecha", "2026-12-18"), "datePublished": page.get("fecha", "2026-12-18"), "author": {"@type": "Person", "name": "Alejandro Rosàs Navarro"},
               "publisher": {"@type": "Organization", "name": NAME, "url": SITE + "/"}})
    out = [head(page, depth, ld), header(page, depth), '<main id="main">', crumbs(page, pages, depth)]
    sec = page["section"]
    eyebrow = page.get("eyebrow") or (pages[sec].get("short", pages[sec]["title"]) if sec in pages and sec != key else "")
    im = img_of(page)
    pic = f'<img class="hero-img" src="{pre}assets/img/{im}.webp?v={iv(im)}" alt="" width="1200" height="600">' if im else ""
    out.append(f'<section class="page-hero{" has-img" if im else ""}"><div class="wrap"><div><div class="eyebrow">{esc(eyebrow)}</div><h1>{esc(page["title"])}</h1>'
               f'<p class="lead">{esc(page.get("lead", page["desc"]))}</p>' + (f'<p class="post-date">{fecha_txt(page["fecha"], lang)}</p>' if page.get("fecha") else "") + f'</div>{pic}</div></section>')
    if key in ("buscar", "en/search"):
        out.append(f'<div class="wrap" style="padding:30px 0 60px;max-width:820px">{body}</div>')
    elif key == sec and key in ALL_SECTIONS:
        out.append(f'<div class="wrap"><div class="prose" style="padding-top:35px">{body}</div>')
        groups = {}
        for k in children(pages, sec):
            groups.setdefault(k.get("grupo", ""), []).append(k)
        for g, items in groups.items():
            if g:
                out.append(f'<h2 style="margin-top:40px">{esc(g)}</h2>')
            out.append('<div class="index-grid" style="padding-top:15px">' + "".join(card(k, depth) for k in items) + "</div>")
        also = [pages[a] for a in page.get("also", []) if a in pages]
        if also:
            out.append(f'<h2 style="margin-top:40px">{"En otras secciones" if lang == "es" else "In other sections"}</h2>')
            out.append('<div class="index-grid" style="padding-top:15px">' + "".join(card(k, depth) for k in also) + "</div>")
        out.append("</div>")
    else:
        side = toc(body, lang)
        rel = [pages[r if lang == "es" else r] for r in page.get("rel", []) if r in pages]
        if rel:
            side += f'<div class="card"><h3>{t["rel"]}</h3><ul>' + "".join(
                f'<li><a href="{pre}{url_of(r["key"])}">{esc(r.get("short", r["title"]))}</a></li>' for r in rel) + "</ul></div>"
        side += f'<div class="card"><h3>{t["claim_t"]}</h3><p style="margin:0">{t["claim"](pre)}</p></div>'
        out.append(f'<div class="wrap article-grid"><article class="prose">{body}<p class="meta">{t["meta"](pre)}</p></article><aside class="side">{side}</aside></div>')
        sibs = [p for p in children(pages, sec) if p["key"] != key][:3] if sec else []
        if sibs:
            out.append(f'<section class="related"><div class="wrap"><h2>{t["more"]}</h2><div class="grid">' +
                       "".join(card(x, depth) for x in sibs) + "</div></div></section>")
    out.append("</main>" + footer(page, depth) + "</body></html>")
    write(key, "\n".join(out))


def fix_headings(key, html_):
    """Evita saltos de nivel (h1 → h3): añade un h2 oculto con un nombre útil antes del primer h3 huérfano."""
    m = html_.find("<main")
    if m < 0:
        return html_
    en = key.startswith("en/")
    tool = (key.startswith("herramientas/") or key.startswith("en/tools/")) and not key.endswith("/_index")
    label = ("Tool" if en else "Herramienta") if tool else ("In this section" if en else "En esta sección")
    for _ in range(5):
        prev, pos, hit = 0, m, None
        for mt in re.finditer(r"<h([1-6])[\s>]", html_[m:]):
            h = int(mt.group(1))
            if prev and h > prev + 1:
                hit = m + mt.start(); break
            prev = h
        if hit is None:
            break
        html_ = html_[:hit] + f'<h2 class="sr-only">{label}</h2>' + html_[hit:]
    return html_


def write(key, content):
    content = fix_headings(key, content)
    path = DIST / ("index.html" if key == "index" else url_of(key) + "index.html")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


# ---------------------------------------------------------------- portada

def render_home(pages, lang):
    key = "index" if lang == "es" else "en"
    page = pages[key]
    depth = 0 if lang == "es" else 1
    tpl = (SRC / ("_portada.html" if lang == "es" else "en/_home.html")).read_text(encoding="utf-8")
    sec = lambda name: SECTIONS[lang][[s for s, _ in SECTIONS["es"]].index(name)][0]
    seguros = children(pages, sec("seguros"))
    data = [[p["key"].split("/")[-1], p.get("short", p["title"]), p["desc"], p.get("filtro"),
             (P(depth) + "assets/img/" + img_of(p) + ".webp?v=" + iv(img_of(p))) if img_of(p) else ""] for p in seguros if p.get("filtro")]
    cards = lambda name, n: "".join(card(p, depth) for p in children(pages, sec(name))[:n])
    tpl = (tpl.replace("{{SEGUROS_JSON}}", json.dumps(data, ensure_ascii=False))
              .replace("{{PREVENCION}}", cards("prevencion", 6))
              .replace("{{DERECHOS}}", cards("derechos", 3))
              .replace("{{HERRAMIENTAS}}", cards("herramientas", 6))
              .replace("{{PRE}}", P(depth)).replace('id="promo"', 'id="promo" data-iv=\'' + json.dumps({k: iv(k) for k in ("hogar","coche","salud","viaje","mascotas","vida","negocio","decesos")}) + '\''))
    ld = [{"@context": "https://schema.org", "@type": "Organization", "name": NAME, "url": SITE + "/", "email": MAIL}]
    write(key, head(page, depth, ld) + header(page, depth) + tpl + footer(page, depth) + "</body></html>")


def render_404():
    for lang, fname in (("es", "404.html"), ("en", "en/404.html")):
        t = T[lang]
        page = {"key": "404", "lang": lang, "section": "", "title": t["nf_t"], "desc": t["nf_t"]}
        out = (head(page, "/") + header(page, "/") +
               f'<main id="main"><section class="page-hero"><div class="wrap"><div class="eyebrow">Error 404</div><h1>{t["nf_h"]}</h1>'
               f'<p class="lead">{t["nf_p"]}</p></div></section></main>' + footer(page, "/") + "</body></html>")
        (DIST / fname).parent.mkdir(parents=True, exist_ok=True)
        (DIST / fname).write_text(out.replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"'), encoding="utf-8")


def sitemap(pages):
    def alt(p):
        o = p.get("en") if p["lang"] == "es" else p.get("es")
        if not o:
            return ""
        es_k, en_k = (p["key"], o) if p["lang"] == "es" else (o, p["key"])
        return (f'<xhtml:link rel="alternate" hreflang="es" href="{SITE}/{url_of(es_k)}"/>'
                f'<xhtml:link rel="alternate" hreflang="en" href="{SITE}/{url_of(en_k)}"/>')
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
           "".join(f"<url><loc>{SITE}/{url_of(k)}</loc><lastmod>{pages[k].get('fecha', '2026-12-18')}</lastmod>{alt(pages[k])}</url>\n" for k in sorted(pages) if k not in ("buscar", "en/search")) + "</urlset>\n")
    (DIST / "sitemap.xml").write_text(xml, encoding="utf-8")
    (DIST / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")



def search_index(pages):
    """Índice de búsqueda por idioma: [url, título, descripción, sección, encabezados, texto]."""
    names = {k: n for v in SECTIONS.values() for k, n in v}
    for lang in ("es", "en"):
        out = []
        for k, p in sorted(pages.items()):
            if p["lang"] != lang or k in ("index", "en", "buscar", "en/search"):
                continue
            body = p["body"]
            heads = " · ".join(re.sub(r"[*_`]", "", h).strip() for h in re.findall(r"^#{2,4}\s+(.+)$", body, re.M))
            if p.get("short") and p["short"] != p["title"]:
                heads = p["short"] + " · " + heads
            txt = re.sub(r"^:::.*$|^#{1,6}\s+|\[([^\]]*)\]\([^)]*\)|[*_`>|]|^-{3,}$|<[^>]+>", lambda m: m.group(1) or " ", body, flags=re.M)
            txt = re.sub(r"\s+", " ", txt).strip()
            sec = names.get(p["section"], "")
            if not sec and k.split("/")[-1] in ("glosario", "glossary"):
                sec = "Glosario" if lang == "es" else "Glossary"
            out.append([url_of(k), p.get("title", k), p.get("desc", ""), sec, heads, txt])
        (DIST / "assets" / f"search-{lang}.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

def check_links():
    bad = []
    for f in DIST.rglob("*.html"):
        if f.name == "404.html":
            continue
        for h in re.findall(r'href="([^"#:]+)', f.read_text(encoding="utf-8")):
            if h.startswith(("http", "mailto")):
                continue
            tgt = (f.parent / h.split("?")[0]).resolve()
            if tgt.is_dir():
                tgt = tgt / "index.html"
            if not tgt.exists():
                bad.append((str(f.relative_to(DIST)), h))
    return bad


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    pages = load()
    for p in pages.values():
        if p["key"] not in ("index", "en"):
            render_page(p, pages)
    render_home(pages, "es")
    if "en" in pages:
        render_home(pages, "en")
    render_404()
    (DIST / "assets").mkdir(exist_ok=True)
    css = (ASSETS / "base.css").read_text(encoding="utf-8") + "\n" + (ASSETS / "extra.css").read_text(encoding="utf-8") + "\n" + (ASSETS / "theme.css").read_text(encoding="utf-8")
    (DIST / "assets" / "site.css").write_text(css, encoding="utf-8")
    for f in ASSETS.iterdir():
        if f.suffix in (".js", ".svg", ".png", ".jpg"):
            shutil.copy(f, DIST / "assets" / f.name)
    shutil.copytree(ASSETS / "img", DIST / "assets" / "img", dirs_exist_ok=True)
    shutil.copytree(ASSETS / "fonts", DIST / "assets" / "fonts", dirs_exist_ok=True)
    shutil.copy(ASSETS / "htaccess", DIST / ".htaccess")
    sitemap(pages)
    search_index(pages)
    bad = check_links()
    n_es = sum(1 for p in pages.values() if p["lang"] == "es")
    n_en = len(pages) - n_es
    missing = [k for k, p in pages.items() if p["lang"] == "es" and not p.get("en")]
    print(f"{n_es} páginas ES · {n_en} páginas EN · {len(bad)} enlaces rotos · {len(missing)} sin traducción")
    for b in bad[:40]:
        print("  roto:", *b)


if __name__ == "__main__":
    main()

"""Convierte enlaces y rel con rutas en castellano a sus rutas inglesas dentro de src/en/."""
import re, pathlib
SRC = pathlib.Path(__file__).resolve().parent.parent / "src"
SEC = {"seguros": "insurance", "derechos": "rights", "siniestros": "claims", "prevencion": "prevention",
       "guias": "guides", "herramientas": "tools", "paises": "countries"}
SLUG = {
 "obligatorios": "compulsory-insurance", "hogar": "home-insurance", "salud": "health-insurance", "vida": "life-insurance",
 "coche-y-moto": "car-and-motorbike-insurance", "viaje": "travel-insurance", "accidentes": "personal-accident-insurance",
 "dependencia": "long-term-care-insurance", "decesos": "funeral-insurance", "mascotas": "pet-insurance",
 "alquiler-e-impago": "rental-and-rent-guarantee-insurance", "comunidad-de-propietarios": "building-insurance-for-owners-associations",
 "dental": "dental-insurance", "responsabilidad-civil-familiar-perros-y-caza": "personal-liability-dogs-and-hunting",
 "negocio-y-comercio": "business-insurance", "responsabilidad-civil-profesional": "professional-indemnity-insurance",
 "ciberriesgos": "cyber-insurance",
 "dar-de-baja-un-seguro": "cancelling-a-policy", "hipoteca-y-seguros-vinculados": "mortgages-and-linked-insurance",
 "cuestionario-de-salud-y-olvido-oncologico": "health-questionnaire-and-right-to-be-forgotten",
 "reclamar-a-la-aseguradora": "complaining-to-your-insurer", "pago-de-la-indemnizacion-y-peritaje": "claim-payments-and-loss-adjusters",
 "desistimiento-y-contratacion-a-distancia": "cooling-off-period", "impago-de-la-prima": "unpaid-premiums",
 "consorcio-de-compensacion-de-seguros": "insurance-compensation-consortium",
 "fuga-de-agua": "water-leak", "robo-en-casa": "burglary", "accidente-de-trafico": "road-accident", "incendio": "house-fire",
 "problemas-en-un-viaje": "problems-while-travelling", "inundacion-y-temporal": "floods-and-storms",
 "agua-e-incendios-en-casa": "water-and-fire-at-home", "robos-en-casa": "preventing-burglary", "seguridad-vial": "road-safety",
 "estafas-digitales": "online-scams", "viajar-seguro": "safe-travel", "caidas-y-accidentes-en-casa": "falls-and-home-accidents",
 "inundaciones-y-temporales": "floods-and-storms",
 "como-leer-una-poliza": "how-to-read-a-policy", "antes-de-renovar": "before-you-renew",
 "infraseguro-y-regla-proporcional": "underinsurance-and-average", "seguros-duplicados": "duplicate-insurance",
 "preguntas-antes-de-contratar": "questions-before-buying", "documentos-que-conviene-guardar": "documents-to-keep",
 "seguros-a-lo-largo-de-la-vida": "insurance-through-life",
 "comparar-presupuestos": "compare-quotes", "calculadora-del-hogar": "home-sum-insured-calculator",
 "inventario-del-hogar": "home-inventory", "calendario-de-renovaciones": "renewal-calendar", "modelos-de-carta": "letter-templates",
 "espana": "spain", "mexico": "mexico", "chile": "chile", "argentina": "argentina", "colombia": "colombia", "peru": "peru",
}
SPECIAL = {"prevencion/negocio-y-comercio": "prevention/business-premises"}
ROOT = {"glosario": "glossary", "preguntas-frecuentes": "faq", "quien-esta-detras": "about", "criterio-editorial": "editorial-policy",
        "aviso-legal": "legal-notice", "privacidad": "privacy", "cookies": "cookies"}

def conv(path):
    p = path.strip("/")
    if p in SPECIAL: return SPECIAL[p]
    parts = p.split("/")
    if parts[0] in SEC:
        out = [SEC[parts[0]]] + ([SLUG.get(parts[1], parts[1])] if len(parts) > 1 else [])
        return "/".join(out)
    if p in ROOT: return ROOT[p]
    return None

def fix(text):
    def link(m):
        c = conv(m.group(1))
        return f"](/en/{c}/" + (m.group(2) or "") + ")" if c else m.group(0)
    text = re.sub(r"\]\(/(?!en/)([a-z0-9\-/]+?)/(#[a-z0-9\-]+)?\)", link, text)
    def relline(m):
        items = [x.strip() for x in m.group(1).split(",")]
        out = []
        for x in items:
            c = None if x.startswith("en/") else conv(x)
            out.append("en/" + c if c else x)
        return "rel: " + ", ".join(out)
    text = re.sub(r"^rel: (.*)$", relline, text, flags=re.M)
    return text

if __name__ == "__main__":
    for f in (SRC / "en").rglob("*.md"):
        s = f.read_text(encoding="utf-8"); n = fix(s)
        if n != s: f.write_text(n, encoding="utf-8"); print("fixed", f.relative_to(SRC))

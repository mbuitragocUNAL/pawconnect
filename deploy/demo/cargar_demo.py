"""Carga reportes de demostración por la API pública, como lo haría una persona.

    cd api && uv run python ../deploy/demo/cargar_demo.py https://<dominio>

Necesita el código demo de SMS activo en el servidor. Las fotos son de Wikimedia
Commons (créditos en reconocimiento/prueba-commons/FUENTES.md y web/CREDITS.md).

Quedan sin usar, para la demostración en vivo, las fotos de Bo y de Larry en
`reconocimiento/prueba-commons/{bo,larry}/encontrada/`: publicarlas como
«Encontré» muestra en los candidatos el reporte de pérdida de Bo o de Larry.

Las cuentas de demostración usan celulares +5730000001xx. Para borrarlas con sus
reportes, ver deploy/README.md.
"""

from __future__ import annotations

import sys
from datetime import date, timedelta
from pathlib import Path

import httpx

RAIZ = Path(__file__).resolve().parents[2]
PC = RAIZ / "reconocimiento/prueba-commons"
IMG = RAIZ / "web/public/img"
HOY = date.today()


def hace(dias: int) -> str:
    return (HOY - timedelta(days=dias)).isoformat()


# (celular, nombre público)
PERSONAS = {
    "laura": ("+573000000101", "Laura"),
    "andres": ("+573000000102", "Andrés"),
    "camila": ("+573000000103", "Camila"),
    "julian": ("+573000000104", "Julián"),
    "valentina": ("+573000000105", "Valentina"),
    "mateo": ("+573000000106", "Mateo"),
    "sofia": ("+573000000107", "Sofía"),
}

# Zonas (localidad o barrio) con un punto aproximado. La API guarda la
# coordenada exacta en privado y publica un centro desplazado dentro de 500 m.
Z = {
    "Chapinero": (4.6486, -74.0628),
    "Rosales": (4.6560, -74.0540),
    "Teusaquillo": (4.6340, -74.0790),
    "Galerías": (4.6430, -74.0760),
    "Usaquén": (4.6946, -74.0309),
    "Cedritos": (4.7230, -74.0400),
    "Suba": (4.7410, -74.0840),
    "Niza": (4.7150, -74.0700),
    "Engativá": (4.7070, -74.1100),
    "Kennedy": (4.6280, -74.1500),
    "Castilla": (4.6380, -74.1380),
    "Chía": (4.8610, -74.0590),
}

REPORTES = [
    # --- la historia de la demostración: Bo (perro) y Larry (gato) están perdidos
    dict(quien="laura", tipo="perdido", especie="perro", nombre="Bo", tamano="mediano", dias=3, zona="Chapinero",
         rasgos="Perro de agua portugués negro, pecho con mechón blanco. Collar azul. Responde a su nombre.",
         fotos=[PC / "bo/registro/bo-00.jpg", PC / "bo/registro/bo-01.jpg", PC / "bo/registro/bo-02.jpg"]),
    dict(quien="camila", tipo="perdido", especie="gato", nombre="Larry", tamano="mediano", dias=5, zona="Teusaquillo",
         rasgos="Gato atigrado café con pecho y patas blancas. Asustadizo con extraños.",
         fotos=[PC / "larry/registro/larry-01.jpg", PC / "larry/registro/larry-02.jpg", PC / "larry/registro/larry-03.jpg"]),
    # --- parecidos que también aparecen como candidatos
    dict(quien="andres", tipo="encontrado", especie="perro", tamano="mediano", dias=2, zona="Rosales",
         rasgos="Perro negro de pelo rizado, sin collar. Está bien y lo tengo en casa.", puede_cuidarlo="Unos días",
         fotos=[PC / "sunny/encontrada/sunny-04.jpg"]),
    dict(quien="julian", tipo="visto", especie="gato", tamano="mediano", dias=1, zona="Usaquén",
         rasgos="Gato blanco con manchas negras cerca del parque. No se dejó coger.",
         fotos=[PC / "gladstone/encontrada/gladstone-04.jpg"]),
    # --- el resto de la ciudad
    dict(quien="valentina", tipo="perdido", especie="perro", nombre="Toby", tamano="mediano", dias=6, zona="Suba",
         rasgos="Criollo café claro, orejas caídas. Tiene placa con su nombre.",
         fotos=[IMG / "toby.jpg"]),
    dict(quien="mateo", tipo="encontrado", especie="perro", tamano="pequeno", dias=2, zona="Engativá",
         rasgos="Terrier dorado, muy juguetón. Lo encontré cerca de la avenida.", puede_cuidarlo="Unos días",
         fotos=[IMG / "dorado.jpg"]),
    dict(quien="mateo", tipo="visto", especie="perro", tamano="mediano", dias=1, zona="Niza",
         rasgos="Perra color canela caminando sola por el andén, parecía perdida.",
         fotos=[IMG / "canela.jpg"]),
    dict(quien="sofia", tipo="perdido", especie="gato", nombre="Mora", tamano="pequeno", dias=8, zona="Kennedy",
         rasgos="Gata gris atigrada, ojos verdes. Salió por la ventana.",
         fotos=[IMG / "mora.jpg"]),
    dict(quien="sofia", tipo="encontrado", especie="gato", tamano="mediano", dias=3, zona="Castilla",
         rasgos="Gato blanco y negro en la calle, flaco pero sano.", puede_cuidarlo="Solo hoy",
         fotos=[IMG / "gato-bn.jpg"]),
    dict(quien="andres", tipo="encontrado", especie="perro", tamano="grande", dias=4, zona="Kennedy",
         rasgos="Perra negra grande, muy dócil. Tiene una cicatriz en la pata trasera.",
         fotos=[IMG / "negra.jpg"]),
    dict(quien="valentina", tipo="perdido", especie="perro", nombre="Lucas", tamano="mediano", dias=10, zona="Cedritos",
         rasgos="Criollo blanco con manchas cafés. Lleva un pañuelo rojo.",
         fotos=[IMG / "lucas.jpg"]),
    dict(quien="camila", tipo="visto", especie="perro", tamano="mediano", dias=0, zona="Usaquén",
         rasgos="Perro oscuro durmiendo en la entrada del centro comercial.",
         fotos=[IMG / "oscura.jpg"]),
    dict(quien="laura", tipo="encontrado", especie="perro", tamano="mediano", dias=5, zona="Chía",
         rasgos="Perro dormido junto a la carretera, con collar sin placa.", puede_cuidarlo="Unos días",
         fotos=[IMG / "perro-anden.jpg"]),
]


def main(base: str) -> None:
    api = base.rstrip("/") + "/api"
    c = httpx.Client(timeout=120)
    tokens: dict[str, dict] = {}

    for clave, (cel, nombre) in PERSONAS.items():
        r = c.post(f"{api}/cuentas/codigo/", json={"celular": cel})
        r.raise_for_status()
        codigo = r.json().get("codigo_demo")
        if not codigo:
            sys.exit("El servidor no tiene activo el código demo (SMS_DEMO_ENABLED).")
        r = c.post(f"{api}/cuentas/verificar/", json={
            "celular": cel, "codigo": codigo, "acepta_tratamiento": True, "nombre_publico": nombre})
        r.raise_for_status()
        tokens[clave] = {"Authorization": f"Token {r.json()['token']}"}

    ok = 0
    for rep in REPORTES:
        h = tokens[rep["quien"]]
        lat, lng = Z[rep["zona"]]
        datos = {
            "tipo": rep["tipo"], "especie": rep["especie"], "nombre": rep.get("nombre", ""),
            "rasgos": rep["rasgos"], "tamano": rep["tamano"], "fecha_evento": hace(rep["dias"]),
            "zona_nombre": rep["zona"], "lat": lat, "lng": lng, "autoriza_ubicacion": True,
            "puede_cuidarlo": rep.get("puede_cuidarlo", ""),
        }
        r = c.post(f"{api}/reportes/", headers=h, json=datos)
        if r.status_code != 201:
            print(f"✗ {rep['tipo']} {rep['zona']}: {r.status_code} {r.text[:200]}")
            continue
        rid = r.json()["id"]
        aceptadas = 0
        for foto in rep["fotos"]:
            with open(foto, "rb") as fh:
                r = c.post(f"{api}/reportes/{rid}/fotos/", headers=h, files={"foto": (foto.name, fh, "image/jpeg")})
            if r.status_code == 201:
                aceptadas += 1
            else:
                print(f"  foto {foto.name}: {r.status_code} {r.text[:120]}")
        if aceptadas == 0:
            c.delete(f"{api}/reportes/{rid}/cancelar/", headers=h)
            print(f"✗ {rep['tipo']} {rep['zona']}: ninguna foto aceptada, se canceló")
            continue
        ok += 1
        etiqueta = rep.get("nombre") or rep["especie"]
        print(f"✓ {rep['tipo']:10} {etiqueta:8} {rep['zona']:12} {aceptadas} foto(s)")
    print(f"{ok} de {len(REPORTES)} reportes publicados.")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "https://d3isfknsr7jbfw.cloudfront.net")

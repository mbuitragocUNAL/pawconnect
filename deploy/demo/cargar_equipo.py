"""Publica como «perdidas» las mascotas del equipo, con sus fotos de registro.

    cd api && uv run python ../deploy/demo/cargar_equipo.py https://<dominio>

Lee `reconocimiento/fotos-equipo/<dueño>-<especie>-<rasgo>/registro/`, que no está
en git. Solo los recortes llegan al servidor (la API descarta la foto original).
Las fotos de `encontrada/` quedan para la demostración en vivo: publicar una como
«Encontré» muestra a la mascota perdida entre los candidatos.

Una cuenta por dueño, con celulares +5730000002xx y nombre público «PawTeam».
"""

from __future__ import annotations

import sys
from datetime import date, timedelta
from pathlib import Path

import httpx

RAIZ = Path(__file__).resolve().parents[2]
EQUIPO = RAIZ / "reconocimiento/fotos-equipo"

ZONAS = [
    ("Chapinero", 4.6486, -74.0628), ("Teusaquillo", 4.6340, -74.0790), ("Usaquén", 4.6946, -74.0309),
    ("Suba", 4.7410, -74.0840), ("Engativá", 4.7070, -74.1100), ("Fontibón", 4.6780, -74.1440),
    ("Kennedy", 4.6280, -74.1500), ("Barrios Unidos", 4.6670, -74.0750), ("Cedritos", 4.7230, -74.0400),
    ("Modelia", 4.6720, -74.1180),
]
GATO = {"gato", "gata"}
RASGOS = {
    "atigrado": "Gato atigrado, muy curioso.",
    "ojos-azules": "Gato de ojos azules, tímido con extraños.",
    "husky": "Husky siberiano, ojos claros. Muy amistoso.",
    "blanco": "Perro blanco, pelo largo. Lleva collar.",
    "crema": "Perro color crema, pelo corto.",
    "gris": "Perro gris, de tamaño mediano.",
    "negro-cafe": "Perro negro con café en las patas y la cara.",
}


def main(base: str) -> None:
    api = base.rstrip("/") + "/api"
    c = httpx.Client(timeout=180)
    carpetas = sorted(p for p in EQUIPO.iterdir() if (p / "registro").is_dir())
    duenos = sorted({p.name.split("-")[0] for p in carpetas})
    tokens = {}
    for i, d in enumerate(duenos, start=1):
        cel = f"+5730000002{i:02d}"
        r = c.post(f"{api}/cuentas/codigo/", json={"celular": cel})
        r.raise_for_status()
        r = c.post(f"{api}/cuentas/verificar/", json={
            "celular": cel, "codigo": r.json()["codigo_demo"], "acepta_tratamiento": True, "nombre_publico": "PawTeam"})
        r.raise_for_status()
        tokens[d] = {"Authorization": f"Token {r.json()['token']}"}

    for i, carpeta in enumerate(carpetas):
        dueno, especie, *resto = carpeta.name.split("-")
        rasgo = "-".join(resto)
        especie = "gato" if especie in GATO else "perro"
        zona, lat, lng = ZONAS[i % len(ZONAS)]
        h = tokens[dueno]
        r = c.post(f"{api}/reportes/", headers=h, json={
            "tipo": "perdido", "especie": especie, "nombre": "",
            "rasgos": RASGOS.get(rasgo, "") or ("Gata de la casa." if carpeta.name.endswith("gata") else "Perro de la casa."),
            "tamano": "mediano", "fecha_evento": (date.today() - timedelta(days=2 + i % 7)).isoformat(),
            "zona_nombre": zona, "lat": lat, "lng": lng, "autoriza_ubicacion": True})
        if r.status_code != 201:
            print(f"✗ {carpeta.name}: {r.status_code} {r.text[:200]}")
            continue
        rid = r.json()["id"]
        aceptadas = 0
        for foto in sorted((carpeta / "registro").iterdir())[:3]:
            with open(foto, "rb") as fh:
                r = c.post(f"{api}/reportes/{rid}/fotos/", headers=h, files={"foto": (foto.name, fh)})
            if r.status_code == 201:
                aceptadas += 1
            else:
                print(f"  {carpeta.name}/{foto.name}: {r.status_code} {r.text[:120]}")
        if not aceptadas:
            c.delete(f"{api}/reportes/{rid}/cancelar/", headers=h)
            print(f"✗ {carpeta.name}: ninguna foto aceptada, se canceló")
        else:
            print(f"✓ {carpeta.name:24} {zona:15} {aceptadas} foto(s)")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "https://d3isfknsr7jbfw.cloudfront.net")

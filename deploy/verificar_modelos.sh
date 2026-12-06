#!/bin/sh
# ¿Los modelos funcionan en el servidor? Dos pruebas, sin tocar la base de datos:
#
# 1. El servicio de reconocimiento responde y tiene los dos modelos cargados.
# 2. El banco de prueba de Wikimedia Commons (reconocimiento/prueba-commons) corre
#    con los mismos pesos que usa el servicio y debe dar el resultado medido en el
#    portátil: recall@1 de 24 de 29 (83 %). Si sale lo mismo, el servidor recorta y
#    compara igual que en desarrollo.
#
# En el servidor:  sudo sh /opt/pawconnect/deploy/verificar_modelos.sh
set -eu
cd /opt/pawconnect
C="docker compose -f deploy/compose.yaml --env-file deploy/.env"

echo "== 1. Servicio de reconocimiento"
$C exec -T api python -c "import httpx; print(httpx.get('http://reconocimiento:8001/salud', timeout=10).text)"

echo "== 2. Banco de prueba (5 animales, 49 fotos; tarda unos minutos en CPU)"
TMP=$(mktemp -d)
cp -r reconocimiento/prueba-commons/. "$TMP/"
rm -rf "$TMP/.cache-pawmatch"
$C run --rm --no-deps -T -v "$TMP:/datos" reconocimiento \
  python pawmatch.py evaluar /datos --salida /datos/informe.html 2>&1 \
  | grep -v -E 'Loading weights|HF_TOKEN|it/s\]' || true
rm -rf "$TMP"
echo "Esperado: recall@1 24/29 (83 %), recall@5 29/29."

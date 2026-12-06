#!/bin/sh
# Trae la última versión de la rama del despliegue y reconstruye lo que cambió.
# En el servidor:  sudo sh /opt/pawconnect/deploy/actualizar.sh
set -eu

cd /opt/pawconnect
RAMA=$(grep '^RAMA=' deploy/.env | cut -d= -f2)
RAMA=${RAMA:-deploy/aws}

git fetch --quiet origin "$RAMA"
git checkout --quiet "$RAMA"
git reset --quiet --hard "origin/$RAMA"
echo "Versión: $(git log --oneline -1)"

docker compose -f deploy/compose.yaml --env-file deploy/.env up -d --build --remove-orphans
docker image prune -f >/dev/null
docker compose -f deploy/compose.yaml --env-file deploy/.env ps

#!/bin/bash
# Datos de usuario del EC2: prepara un Ubuntu 24.04 recién creado.
# Se lanza con S3_BUCKET reemplazado. No arranca la aplicación: eso lo hace
# deploy/actualizar.sh, cuando ya se sabe el dominio de CloudFront.
set -euxo pipefail

RAMA="${RAMA:-deploy/aws}"
S3_BUCKET="__S3_BUCKET__"
AWS_REGION="us-east-2"

# 4 GB de swap: compilar Next.js mientras los modelos están en memoria.
if [ ! -f /swapfile ]; then
  fallocate -l 4G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

# Docker desde su repositorio oficial (trae compose y buildx).
apt-get update
apt-get install -y ca-certificates curl git
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  > /etc/apt/sources.list.d/docker.list
apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
systemctl enable --now docker

# Código.
if [ ! -d /opt/pawconnect ]; then
  git clone --branch "$RAMA" https://github.com/mbuitragocUNAL/pawconnect.git /opt/pawconnect
fi

# Secretos generados aquí: no salen del servidor.
ENV_FILE=/opt/pawconnect/deploy/.env
if [ ! -f "$ENV_FILE" ]; then
  umask 077
  cat > "$ENV_FILE" <<EOF
RAMA=$RAMA
DOMINIO=pendiente
AWS_REGION=$AWS_REGION
S3_BUCKET=$S3_BUCKET
POSTGRES_PASSWORD=$(openssl rand -hex 24)
DJANGO_SECRET_KEY=$(openssl rand -base64 48 | tr -d '\n')
SMS_DEMO_ENABLED=true
SMS_DEMO_CODE=123456
EOF
fi

touch /var/lib/pawconnect-listo

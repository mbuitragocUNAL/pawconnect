# Despliegue en AWS (demostración)

Todo PawConnect corre en un servidor EC2 con Docker Compose, detrás de CloudFront para tener HTTPS. Es un despliegue para la presentación y la muestra final, no para producción.

```
persona ──HTTPS──▶ CloudFront ──HTTP──▶ EC2 :80  proxy (nginx)
                                              ├─ /api/, /admin/, /static/ ─▶ api (Django + gunicorn)
                                              └─ lo demás ────────────────▶ web (Next.js)
                                        api ─▶ db (Postgres + pgvector, en el disco del EC2)
                                        api ─▶ reconocimiento (OWL-ViT + DINOv2 en CPU)
                                        api ─▶ S3 (recortes, privados)
```

| Pieza | Valor |
|---|---|
| Proyecto de AWS | Región `us-east-2` (la del proyecto) |
| Servidor | `m7i-flex.large` (2 vCPU, 8 GB), Ubuntu 24.04, 30 GB, etiqueta `proyecto=pawconnect` |
| Acceso al servidor | Session Manager (sin SSH ni llaves): `aws ssm start-session --target <instancia>` |
| Puerto abierto | Solo el 80, y solo para CloudFront (lista de prefijos `com.amazonaws.global.cloudfront.origin-facing`) |
| Fotos | Bucket `pawconnect-recortes-<cuenta>`, privado. El servidor entra con el rol `pawconnect-servidor`, sin llaves |
| Secretos | `deploy/.env` en el servidor (lo genera `servidor-inicial.sh`). No está en git |
| Ingreso | Código demo `123456` (`SMS_DEMO_ENABLED=true`) con `DEBUG` apagado, mientras no haya proveedor de SMS |

## Archivos

- `servidor-inicial.sh`: datos de usuario del EC2. Instala Docker, clona la rama `deploy/aws` y genera `deploy/.env`.
- `compose.yaml`: los servicios del servidor.
- `nginx.conf`: el proxy que reparte entre la web y la API.
- `actualizar.sh`: trae la última versión de la rama y reconstruye.
- `verificar_modelos.sh`: revisa que el reconocimiento tenga los modelos cargados y corre el banco de fotos de Wikimedia Commons (debe dar recall@1 de 24 de 29).
- `demo/`: cargadores de datos de demostración (ver abajo).

## Publicar un cambio

1. Sube el cambio a la rama `deploy/aws`.
2. Corre la actualización en el servidor:

```bash
aws ssm send-command --region us-east-2 --document-name AWS-RunShellScript \
  --targets Key=tag:proyecto,Values=pawconnect \
  --parameters 'commands=["sh /opt/pawconnect/deploy/actualizar.sh"]'
```

## Datos de demostración

- `demo/cargar_demo.py`: 13 reportes con fotos de Wikimedia Commons en distintas zonas de Bogotá y Chía (cuentas `+5730000001xx`).
- `demo/cargar_equipo.py`: las mascotas del equipo como perdidas, con sus fotos de registro (`reconocimiento/fotos-equipo/`, fuera de git; cuentas `+5730000002xx`).

Para la demostración en vivo quedan sin publicar las fotos de `encontrada/` de Bo, de Larry y de cada mascota del equipo: publicar una como «Encontré» cerca de su zona muestra a la mascota perdida en el primer puesto.

## Crear un administrador

```bash
aws ssm start-session --region us-east-2 --target <instancia>
sudo docker compose -f /opt/pawconnect/deploy/compose.yaml --env-file /opt/pawconnect/deploy/.env exec api python manage.py createsuperuser
```

## Antes de producción

- Proveedor de SMS y `SMS_DEMO_ENABLED=false`: hoy cualquiera entra con `123456` a cualquier celular.
- Base de datos administrada (RDS con pgvector) y copias de seguridad: hoy vive en el disco del servidor.
- Dominio propio y certificado en CloudFront.
- CI/CD: una acción de GitHub que corra las pruebas y luego `actualizar.sh` por Session Manager.

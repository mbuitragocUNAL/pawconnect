export type ModuleLink = {
  label: string
  href: string
  verify?: boolean
}

export type InformativeModule = {
  id: string
  title: string
  summary: string
  requirements?: string[]
  steps?: string[]
  recommendations?: string[]
  cost?: string
  location?: string
  verification?: string
  contacts?: ModuleLink[]
  sources: ModuleLink[]
}

const idpyba = "https://www.animalesbog.gov.co"
const bogota = "https://bogota.gov.co"

export const informativeModules: InformativeModule[] = [
  {
    id: "perdidas",
    title: "Mascotas perdidas y encontradas",
    summary:
      "El IDPYBA publica avisos de animales extraviados para ayudar al reencuentro. Es un servicio de difusión: publica la información que recibe, pero no la verifica ni hace el contacto entre las partes.",
    steps: [
      "Escribe a animalesperdidos@animalesbog.gov.co y adjunta una foto reciente en buena resolución.",
      "Incluye nombre, raza, edad y una descripción breve: tamaño, condiciones físicas especiales y si necesita medicamentos o cuidados.",
      "Cuenta cómo ocurrió la pérdida, el lugar exacto, la fecha y el último sitio donde fue visto. Deja un dato de contacto.",
      "Consulta el portal oficial para revisar los avisos publicados.",
    ],
    recommendations: [
      "Si encontraste un animal herido o en riesgo de muerte, llama al 123.",
      "Un veterinario puede leer un microchip con un lector de radiofrecuencia.",
      "Si no puedes quedártelo, puedes consultar cómo ofrecerte como hogar de paso.",
      "Para prevenir pérdidas: placa de identificación, microchip, correa o pechera y supervisión en espacios públicos.",
      "Si crees que fue robado, consulta la orientación jurídica del IDPYBA. Si hay extorsión, denuncia ante la Fiscalía o el Gaula.",
    ],
    cost: "Gratuito.",
    contacts: [
      { label: "Enviar aviso por correo", href: "mailto:animalesperdidos@animalesbog.gov.co" },
      { label: "Portal de animales perdidos", href: `${idpyba}/wpyba/animalesperdidos/` },
    ],
    sources: [{ label: "Información del IDPYBA", href: `${bogota}/mi-ciudad/ambiente/reportar-mascota-extraviada-en-perros-y-gatos-buscan-su-hogar-bogota` }],
  },
  {
    id: "microchip",
    title: "Microchip y Ciudadano de 4 Patas",
    summary:
      "El microchip tiene un número único de 15 dígitos, no vence y se lee con un lector de radiofrecuencia. Los datos se registran en la plataforma distrital Ciudadano de 4 Patas.",
    requirements: [
      "Como referencia histórica de convocatorias: animal de al menos 2 meses y sin enfermedades de la piel.",
      "En esas convocatorias se solicitaba fotocopia de la cédula del tenedor, recibo reciente de servicio público y carné de vacunación.",
    ],
    recommendations: [
      "Quien implanta el microchip debe registrar y mantener actualizada la información en Ciudadano de 4 Patas.",
      "Las clínicas veterinarias privadas pueden cobrar por el procedimiento.",
    ],
    cost: "Gratuito para animales de hogares de estratos 1, 2 y 3 en jornadas distritales.",
    location:
      "El punto fijo indicado históricamente es la Unidad de Cuidado Animal, Carrera 106A # 67-02. Las jornadas también pueden realizarse en distintas localidades.",
    verification:
      "Los requisitos, días y horarios citados son históricos y pueden cambiar. Confírmalos antes de desplazarte.",
    contacts: [{ label: "Consultar canales del IDPYBA", href: idpyba, verify: true }],
    sources: [
      { label: "Sistema de identificación de animales en Bogotá", href: `${bogota}/mi-ciudad/ambiente/sistema-de-identificacion-registro-y-monitoreo-de-animales-en-bogota` },
      { label: "Sitio oficial del IDPYBA", href: idpyba, verify: true },
    ],
  },
  {
    id: "esterilizacion",
    title: "Esterilización gratuita",
    summary:
      "El IDPYBA ofrece cupos gratuitos y limitados para esterilizar perros y gatos. Los turnos se abren por temporadas y es necesario tener uno asignado.",
    requirements: [
      "Dirigido a animales de hogares de estratos 1, 2 y 3, o en condición de vulnerabilidad o de calle.",
      "El animal debe residir en Bogotá; el programa no atiende animales de otros municipios.",
      "La persona que solicita el turno debe ser mayor de edad.",
      "Las condiciones indicadas para el animal son buen estado de salud y edad entre 4 meses y 8 años; hembras sin celo ni gestación.",
      "El ayuno indicado es de 3 horas para líquidos y 8 horas para sólidos. Los exámenes prequirúrgicos mencionados son voluntarios.",
    ],
    steps: [
      "Consulta la apertura de turnos en los canales oficiales del IDPYBA.",
      "Solicita el turno por los canales oficiales; es obligatorio tenerlo asignado.",
      "Lleva al animal en ayunas el día indicado y presenta los documentos que solicite el Instituto.",
    ],
    recommendations: [
      "Los animales de calle pueden ser reportados al IDPYBA para el programa CES, que recoge al animal, lo esteriliza y lo devuelve a su sector.",
      "No se necesitan intermediarios y ningún funcionario está autorizado a cobrar por el servicio.",
    ],
    cost: "Gratuito.",
    verification: "Fechas, cupos, sedes y condiciones pueden cambiar. Confírmalos en el canal oficial antes de solicitar turno.",
    contacts: [{ label: "Consultar turnos y sedes", href: idpyba, verify: true }],
    sources: [{ label: "Jornadas de esterilización en Bogotá", href: `${bogota}/mi-ciudad/ambiente/jornadas-de-esterilizacion-gratis-para-perros-y-gatos-bogota-2026`, verify: true }],
  },
  {
    id: "adopcion",
    title: "Adopción de perros y gatos",
    summary:
      "El IDPYBA ofrece en adopción gratuita animales rescatados que están en la Unidad de Cuidado Animal y también realiza jornadas en distintos sectores.",
    requirements: [
      "Copia de la cédula de ciudadanía y fotocopia de un recibo público.",
      "Disponibilidad para una entrevista con profesionales del Instituto.",
      "Para un perro, lleva correa y collar; para uno de manejo especial, bozal tipo canasta. Para un gato, lleva guacal.",
    ],
    steps: [
      "Consulta los animales disponibles y las jornadas en los canales oficiales.",
      "Asiste a la Unidad de Cuidado Animal o a una jornada y participa en el proceso de evaluación.",
      "El IDPYBA acompaña el proceso antes, durante y después de la adopción.",
    ],
    cost: "Gratuito.",
    location: "Unidad de Cuidado Animal: Carrera 106A # 67-02, barrio El Muelle, Engativá.",
    verification:
      "El horario de adopciones indicado es martes a domingo y festivos, de 10:00 a. m. a 3:00 p. m. El WhatsApp 305 837 4465 fue publicado en campañas. Confirma ambos datos antes de ir o escribir.",
    contacts: [
      { label: "Sitio oficial del IDPYBA", href: idpyba, verify: true },
      { label: "WhatsApp de campañas de adopción: 305 837 4465", href: "https://wa.me/573058374465", verify: true },
    ],
    sources: [
      { label: "Adopciones y Unidad de Cuidado Animal", href: `${bogota}/mi-ciudad/ambiente/animales-rescatados-encontraron-un-nuevo-hogar-en-bogota-2026`, verify: true },
      { label: "Horario de la Unidad de Cuidado Animal", href: "https://bogota.gov.co/en/node/298614", verify: true },
    ],
  },
  {
    id: "hogares",
    title: "Hogares de paso",
    summary:
      "Un hogar de paso cuida temporalmente a un perro o gato rescatado mientras se recupera o espera una familia adoptiva. El IDPYBA realiza seguimiento.",
    steps: [
      "Escribe a hogaresdepaso@animalesbog.gov.co o consulta el formulario vigente del programa.",
      "Elige un animal a partir de las fotos y videos que comparte el IDPYBA.",
      "Envía fotos y videos de la vivienda para su verificación.",
      "Si tienes otros animales, puede coordinarse una sesión de socialización en el Instituto.",
      "Acuerda el día y la hora de la entrega temporal.",
    ],
    recommendations: [
      "Si estás en Cundinamarca, consulta en la alcaldía de tu municipio por la Red Municipal de Hogares de Paso.",
    ],
    verification: "Confirma el formulario actual del programa. En Cundinamarca, las opciones dependen del municipio.",
    contacts: [
      { label: "Escribir al programa de hogares de paso", href: "mailto:hogaresdepaso@animalesbog.gov.co" },
      { label: "Consultar el IDPYBA", href: idpyba, verify: true },
      { label: "Consultar la Gobernación de Cundinamarca", href: "https://www.cundinamarca.gov.co", verify: true },
    ],
    sources: [
      { label: "Cómo ofrecerse como hogar de paso en Bogotá", href: `${bogota}/mi-ciudad/ambiente/como-puedo-servir-de-hogar-de-paso-para-perros-y-gatos-en-bogota`, verify: true },
      { label: "Redes municipales de hogares de paso", href: "https://www.cundinamarca.gov.co/noticias/cundinamarca-acompana-a-37-municipios-en-la-organizacion-de-hogares-de-paso-para-animales", verify: true },
    ],
  },
  {
    id: "vacunacion",
    title: "Vacunación antirrábica gratuita",
    summary:
      "La Secretaría Distrital de Salud ofrece vacunación antirrábica gratuita en puntos fijos y jornadas. La vacuna debe aplicarse cada año.",
    requirements: [
      "Perros y gatos de al menos 3 meses, en buen estado de salud y sin vómito, diarrea ni fiebre.",
      "Las hembras no deben estar gestantes.",
      "No haber recibido la vacuna en los últimos 12 meses.",
      "Lleva el carné de vacunación; si no tienes uno, se entrega en el punto.",
    ],
    recommendations: [
      "Los puntos se organizan por subredes de salud: Norte, Sur, Centro Oriente y Suroccidente.",
      "Las jornadas masivas suelen anunciarse de 9:00 a. m. a 4:00 p. m.",
    ],
    cost: "Gratuito.",
    verification: "Puntos, jornadas y horarios pueden cambiar. Confírmalos antes de ir.",
    contacts: [{ label: "Consultar vacunación en la Secretaría de Salud", href: "https://www.saludcapital.gov.co", verify: true }],
    sources: [
      { label: "Puntos fijos de vacunación antirrábica", href: `${bogota}/mi-ciudad/salud/puntos-fijos-de-vacunacion-antirrabica-gratis-para-mascotas-en-bogota`, verify: true },
      { label: "Secretaría Distrital de Salud", href: "https://www.saludcapital.gov.co", verify: true },
    ],
  },
  {
    id: "maltrato",
    title: "Cómo denunciar maltrato animal",
    summary:
      "El maltrato animal es un delito en Colombia según la Ley 1774 de 2016. Para emergencias en flagrancia o animales en riesgo de muerte, llama al 123.",
    steps: [
      "En una emergencia o caso en flagrancia, llama a la línea 123.",
      "También puedes comunicarte con la línea contra el maltrato del IDPYBA o escribir al correo de protección animal.",
      "Puedes presentar quejas en Bogotá Te Escucha o acudir a la sede indicada por el IDPYBA.",
      "Incluye fecha, dirección exacta, descripción del animal y evidencia disponible.",
    ],
    recommendations: [
      "El Escuadrón Anticrueldad realiza visitas de verificación. Según el caso, puede generarse un expediente para la Inspección de Policía o la Fiscalía.",
      "El IDPYBA recomienda reportar por canales oficiales y no solo en redes sociales.",
    ],
    contacts: [
      { label: "Llamar al 123 (emergencias)", href: "tel:123" },
      { label: "Línea IDPYBA: (601) 439 9801", href: "tel:+576014399801", verify: true },
      { label: "Correo de protección animal", href: "mailto:proteccionanimal@animalesbog.gov.co" },
      { label: "Bogotá Te Escucha", href: `${bogota}/sdqs/` },
    ],
    verification: "El horario publicado para la línea IDPYBA es todos los días de 8:00 a. m. a 4:00 p. m. Confirma si sigue vigente.",
    sources: [
      { label: "Canales oficiales para denunciar maltrato", href: `${bogota}/mi-ciudad/ambiente/cuales-son-los-canales-para-denunciar-casos-de-maltrato-animal-bogota`, verify: true },
      { label: "Bogotá Te Escucha", href: `${bogota}/sdqs/` },
    ],
  },
  {
    id: "urgencias",
    title: "Urgencias y orientación veterinaria",
    summary:
      "El IDPYBA atiende urgencias veterinarias de animales en condición de calle con riesgo vital. También ofrece TeleVet, un servicio gratuito de teleorientación.",
    requirements: [
      "TeleVet está dirigido a personas mayores de edad con animales de hogares de estratos 0, 1, 2 y 3, o en condición de vulnerabilidad o habitabilidad de calle.",
      "Para TeleVet se requiere correo electrónico, internet y disponibilidad aproximada de 30 minutos. Se indica un animal por consulta y máximo dos citas por usuario al mes.",
      "La capacidad publicada es de hasta 140 animales al mes.",
    ],
    steps: [
      "Para un animal de calle con riesgo vital, llama al 123 y describe el caso; un equipo veterinario puede acudir.",
      "Para TeleVet, entra a animalesbog.gov.co, abre “Te Ayudamos”, elige TeleVet y luego “Agenda tu cita”.",
    ],
    recommendations: [
      "TeleVet brinda orientación sobre prevención y signos de alarma, pero no reemplaza una consulta presencial.",
      "No muevas ni manipules bruscamente a un animal gravemente herido antes de recibir indicaciones.",
      "El IDPYBA también realiza brigadas médicas de baja complejidad en localidades.",
    ],
    cost: "La atención de urgencias descrita y la teleorientación son gratuitas.",
    contacts: [
      { label: "Llamar al 123 (urgencias)", href: "tel:123" },
      { label: "Agendar TeleVet en el sitio del IDPYBA", href: idpyba, verify: true },
    ],
    verification: "La disponibilidad y los cupos de TeleVet pueden cambiar. Confirma las condiciones en el sitio oficial.",
    sources: [
      { label: "TeleVet: orientación veterinaria gratuita", href: `${bogota}/mi-ciudad/ambiente/bogota-servicio-gratuito-teleorientacion-veterinaria-con-televet`, verify: true },
      { label: "Sitio oficial del IDPYBA", href: idpyba, verify: true },
    ],
  },
  {
    id: "tenencia",
    title: "Tenencia responsable y perros de manejo especial",
    summary:
      "En espacios públicos, los perros deben ir con correa. Los perros de manejo especial también deben llevar bozal y su tenedor debe contar con póliza de responsabilidad civil.",
    requirements: [
      "En Bogotá, el registro de perros de manejo especial se realiza en la plataforma de la Secretaría Distrital de Gobierno.",
      "El registro genera un carné digital con código QR que debe renovarse cada año.",
      "Incluye razas como Presa Canario, Rottweiler, Staffordshire Terrier y Tosa Japonés, sus mezclas y perros adiestrados para ataque y defensa, entre otros definidos por el Gobierno Nacional.",
    ],
    recommendations: [
      "La orientación presencial se ofrece en alcaldías locales.",
      "Salvando Patas permite registrar mascotas para que los bomberos sepan que hay animales en la vivienda durante una emergencia.",
      "Vecino Buena Pata permite a Juntas de Acción Comunal y vecinos registrar perros y gatos comunitarios.",
    ],
    contacts: [
      { label: "Registrar perros de manejo especial", href: "https://tramite.gobiernobogota.gov.co/registro-caninos/" },
      { label: "Soporte del registro", href: "mailto:registro.caninos@gobiernobogota.gov.co" },
      { label: "Vecino Buena Pata", href: "https://vecinobuenapata.animalesbog.gov.co" },
    ],
    sources: [
      { label: "Registro de perros de manejo especial en Bogotá", href: `${bogota}/mi-ciudad/gobierno/bogota-exige-registro-obligatorio-de-perros-de-manejo-especial` },
      { label: "Salvando Patas", href: `${bogota}/mi-ciudad/seguridad/bogota-impulsa-el-programa-salvando-patas-para-rescatar-mascotas` },
    ],
  },
  {
    id: "juridico",
    title: "Orientación jurídica gratuita",
    summary:
      "El Centro de Atención Jurídica para la Protección y Bienestar Animal ofrece asesoría gratuita presencial o virtual a residentes de Bogotá.",
    recommendations: [
      "Orienta sobre hurto de mascotas, conflictos vecinales o de propiedad horizontal, accidentes con otros animales, responsabilidad médico-veterinaria y presunto maltrato.",
      "La cita se solicita en el portal del IDPYBA, en la sección de atención jurídica. Si hace falta, remiten a consultorios jurídicos de universidades aliadas.",
    ],
    cost: "Gratuito.",
    verification: "El enlace de agendamiento puede cambiar. Confírmalo en el portal del IDPYBA.",
    contacts: [{ label: "Consultar atención jurídica del IDPYBA", href: idpyba, verify: true }],
    sources: [
      { label: "Orientación jurídica y hurto de mascotas", href: `${bogota}/mi-ciudad/ambiente/que-hacer-si-me-roban-mi-perro-o-gato-en-bogota-segun-el-idpyba`, verify: true },
      { label: "Directorio oficial del IDPYBA", href: `${bogota}/servicios/entidad/instituto-distrital-de-proteccion-y-bienestar-animal-idpyba` },
    ],
  },
  {
    id: "cundinamarca",
    title: "Bienestar animal en Cundinamarca",
    summary:
      "Fuera de Bogotá, el Instituto de Protección y Bienestar Animal de Cundinamarca (IPYBAC) acompaña jornadas y programas de bienestar animal en los municipios.",
    recommendations: [
      "El Instituto realiza jornadas de esterilización, valoraciones veterinarias y atención de équidos.",
      "También acompaña Redes Municipales de Hogares de Paso y Juntas Defensoras de Animales.",
      "Para acceder, pregunta en la alcaldía o Secretaría de Gobierno o Agricultura de tu municipio por la próxima jornada.",
      "Las fechas se publican en el sitio de la Gobernación de Cundinamarca.",
    ],
    verification: "No hay un canal único de agendamiento confirmado. No compartas datos de contacto no publicados por fuentes oficiales.",
    contacts: [{ label: "Consultar noticias de la Gobernación", href: "https://www.cundinamarca.gov.co", verify: true }],
    sources: [
      { label: "Acciones de bienestar animal en Cundinamarca", href: "https://www.cundinamarca.gov.co/noticias/cundinamarca-supera-las-51700-acciones-de-bienestar-animal-en-los-116-municipios", verify: true },
      { label: "Hogares de paso en municipios", href: "https://www.cundinamarca.gov.co/noticias/cundinamarca-acompana-a-37-municipios-en-la-organizacion-de-hogares-de-paso-para-animales", verify: true },
      { label: "Unidad quirúrgica móvil", href: "https://www.cundinamarca.gov.co/noticias/cundinamarca-destina-966-millones-a-equipos-y-recursos-para-la-proteccion-en-el-dia-mundial-de-los-animales", verify: true },
    ],
  },
]

export const quickContacts: ModuleLink[] = [
  { label: "Emergencia: línea 123", href: "tel:123" },
  { label: "Maltrato IDPYBA: (601) 439 9801 · todos los días, 8:00 a. m.–4:00 p. m. · confirmar vigencia", href: "tel:+576014399801", verify: true },
  { label: "Protección animal: proteccionanimal@animalesbog.gov.co", href: "mailto:proteccionanimal@animalesbog.gov.co" },
  { label: "Mascotas perdidas: animalesperdidos@animalesbog.gov.co", href: "mailto:animalesperdidos@animalesbog.gov.co" },
  { label: "Hogares de paso: hogaresdepaso@animalesbog.gov.co", href: "mailto:hogaresdepaso@animalesbog.gov.co" },
  { label: "IDPYBA: (601) 647 7117", href: "tel:+576016477117" },
  { label: "Sistema Bogotá Te Escucha", href: `${bogota}/sdqs/` },
]

export const referenceNotice =
  "Información de referencia. Confirma fechas, cupos y requisitos en los canales oficiales antes de ir."

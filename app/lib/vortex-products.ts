export const vortexProducts = [
  {
    id: "document-management", name: "Vortex Document Management", mark: "DM", category: "GESTIÓN DOCUMENTAL · BUSINESS CENTRAL",
    status: "Solicita una demo", headline: "La documentación que necesitas, donde trabajas.",
    intro: "Una solución de gestión documental de Vortex Dynamics para conectar los archivos de tu empresa con sus procesos. Consulta, incorpora y organiza documentación desde Business Central y plantea un portal web para que cada equipo acceda a lo que necesita, según sus permisos.",
    audience: "Para empresas de servicios, distribución e industria que necesitan relacionar contratos, planos, certificados y evidencias con clientes, ventas, proyectos o producción.",
    capabilities: [
      ["Documentos desde Business Central", "Consultar, subir y descargar archivos en el contexto del registro de negocio. El alcance se extiende a las páginas, líneas y documentos relacionados acordados en la implantación."],
      ["Portal web para tu equipo", "Definir un acceso documental fuera de la interfaz de Business Central, con identidad de usuario y permisos de consulta o subida. Los accesos y requisitos de licencia se revisan según la arquitectura elegida."],
      ["Clientes y ciclo comercial", "Vincular contratos, certificados, ofertas y anexos con clientes, pedidos, albaranes, facturas y abonos, conservando la relación con el expediente correspondiente."],
      ["Producción y documentación técnica", "Relacionar planos, revisiones, instrucciones y evidencias con artículos, órdenes de producción, líneas y operaciones incluidas en el alcance."],
      ["Clasificación y búsqueda contextual", "Organizar por categoría, entidad, expediente y fecha. Recuperar documentación propia y relacionada sin duplicaciones innecesarias."],
      ["Versiones e histórico", "Diseñar el control de revisiones y vigencia para distinguir la documentación actual de la histórica, según las capacidades del repositorio configurado."],
      ["Permisos y trazabilidad", "Delimitar quién puede consultar, incorporar o modificar documentos. Definir el registro de acciones y la separación de accesos por empresa, área y expediente."],
      ["Migración y puesta en marcha", "Inventariar carpetas y archivos, definir su clasificación, realizar una carga piloto y migrar por lotes con validación de vínculos e incidencias."],
    ],
    note: "La arquitectura se diseña para cada empresa: SharePoint o Azure Blob Storage como repositorio, con los conectores y el portal que requiera el proyecto. El alcance, los controles documentales, el almacenamiento, las licencias y la disponibilidad se confirman en la propuesta. Las funciones de IA se valoran como una evolución independiente.",
    cta: "Solicitar una demo de Document Management",
  },

  {
    id: "pos", name: "Vortex POS", mark: "POS", category: "PUNTO DE VENTA · BUSINESS CENTRAL",
    status: "Solicita una demo", headline: "Del mostrador a Business Central.",
    intro: "Un punto de venta desarrollado por Vortex Dynamics dentro de Microsoft Dynamics 365 Business Central. Organiza terminales y turnos, prepara ventas de mostrador y convierte sus líneas en una factura de venta borrador del ERP.",
    audience: "Para comercios y empresas con venta de mostrador que quieren preparar sus operaciones en el mismo entorno de Business Central.",
    capabilities: [
      ["Terminales y turnos", "Configurar cada terminal con su cliente de mostrador y almacén, y organizar la apertura y el cierre de turnos por usuario."],
      ["Artículos y referencias", "Añadir artículos por su número o referencia. Se puede utilizar un lector USB de tipo teclado, previa validación con el equipo de la tienda."],
      ["Preparación de la venta", "Reunir artículos y cantidades en un ticket de trabajo no fiscal, antes de continuar con la gestión de la venta."],
      ["Factura borrador en el ERP", "Trasladar la venta a una factura estándar sin registrar. Business Central recalcula los precios, descuentos e IVA mediante sus validaciones."],
    ],
    note: "La versión inicial se presenta para demostración y validación con tu operativa. Su alcance es preparar ventas y generar facturas borrador; no incluye cobros, registro contable ni emisión de tickets fiscales. La compatibilidad con dispositivos y las ampliaciones se revisan en cada propuesta.",
    cta: "Solicitar una demo de Vortex POS",
  },

  {
    id: "payroll", name: "Vortex Payroll", mark: "VP", category: "PERSONAS Y NÓMINAS",
    status: "En desarrollo", headline: "Acerca la nómina al corazón de tu empresa.",
    intro: "Una extensión en desarrollo para gestionar nóminas de España sobre Microsoft Dynamics 365 Business Central. El objetivo: reunir la información salarial y preparar una operativa conectada con la gestión de la empresa.",
    audience: "Para empresas que quieren conectar la administración de personal y la gestión salarial con su ERP.",
    capabilities: [
      ["Información salarial organizada", "Estructurar los datos necesarios para preparar y revisar la nómina dentro del entorno de Business Central."],
      ["Conceptos y deducciones", "Trabajar con conceptos salariales, complementos, devengos y deducciones dentro del alcance previsto del módulo."],
      ["Preparación y revisión", "Desarrollar un circuito de cálculo y revisión con trazabilidad antes de autorizar resultados."],
      ["Recibo salarial", "Preparar la presentación de devengos, deducciones y aportaciones, con documentos de trabajo para su revisión."],
    ],
    note: "Vortex Payroll está en desarrollo. La disponibilidad comercial y el alcance definitivo se confirmarán tras completar la validación funcional, fiscal y de Seguridad Social. Los documentos demostrativos actuales son borradores sin validez para pago.",
    cta: "Quiero información sobre Payroll",
  },
  {
    id: "projects", name: "Vortex Projects", mark: "VX", category: "PROYECTOS Y OPERACIONES",
    status: "Consulta disponibilidad", headline: "Conecta el proyecto con su realidad económica.",
    intro: "Una solución sobre Microsoft Dynamics 365 Business Central para especializar la gestión económica y operativa de proyectos de servicios: desde la oferta y las horas dedicadas hasta el seguimiento de costes y avance.",
    audience: "Para consultoras, ingenierías y empresas de servicios que trabajan por horas, por hitos o combinando ambos modelos.",
    capabilities: [
      ["De la oferta al proyecto", "Organizar ofertas, proyectos, tareas y estados de seguimiento dentro de una misma operativa."],
      ["Horas, costes y tarifas", "Relacionar los partes de trabajo con los costes y las tarifas del proyecto, con controles de registro."],
      ["Producción y avance mensual", "Preparar el seguimiento económico y la revisión mensual, definiendo su relación con la facturación y la contabilidad."],
      ["Projects + People", "Ampliar el alcance con calendarios, jornadas y gestión operativa de personas, según las necesidades del equipo."],
    ],
    note: "La configuración, los procesos incluidos y la disponibilidad se concretan en cada propuesta. Las mejoras de paneles, planificación visual y alertas se revisan por separado; su presentación no implica que estén incluidas o listas para cualquier implantación.",
    cta: "Quiero información sobre Projects",
  },
];
export const productRoutes: Record<string, string> = { "document-management": "/vortex-document-management", pos: "/vortex-pos", payroll: "/vortex-payroll", projects: "/vortex-projects" };

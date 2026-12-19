// Datos de las páginas de caso. La plantilla caso.html los lee con ?id=<clave>.
// Para agregar un caso: suma una entrada aquí y pon caso: "caso.html?id=<clave>" en el proyecto de data.js.
const casos = {
    distribuidora: {
        titulo: "Sistema de gestión para una distribuidora",
        estado: "En producción",
        intro: "Sistema web a medida para una distribuidora de abarrotes. Lo desarrollé de principio a fin, desde los requerimientos del cliente hasta el despliegue en su servidor, y hoy está en producción.",
        tecnologias: ["Laravel 12", "PHP 8.4", "MariaDB", "JavaScript", "Ubuntu 24.04"],
        desafio:
            "El negocio necesitaba un solo sistema para vender en caja, controlar el stock en bodega y en el local, registrar las compras a proveedores y llevar el historial de boletas y notas de crédito, con permisos distintos según el rol de cada persona.",
        modulos: [
            { icono: "fa-cash-register", titulo: "Caja", texto: "Venta por código, nombre o código de barras, impresión de boletas en impresora térmica y pago con dos medios en una misma venta." },
            { icono: "fa-boxes-stacked", titulo: "Catálogo e inventario", texto: "Productos con varias presentaciones (unidad, pack y caja), cada una con su precio, y stock separado por bodega y local con aviso de stock crítico." },
            { icono: "fa-file-invoice", titulo: "Documentos", texto: "Historial de boletas y notas de crédito con filtros por tipo, forma de pago y fecha, más el cierre del día. Si quien la emite no tiene permiso, otro usuario debe autorizar la nota de crédito con su RUT y clave." },
            { icono: "fa-truck-ramp-box", titulo: "Compras y traspasos", texto: "Ingreso de stock leyendo las facturas de proveedores en XML del SII, y traspasos de mercadería entre bodega y local." },
            { icono: "fa-user-shield", titulo: "Roles y administración", texto: "Roles de administrador, vendedor y bodega con permisos propios, mantenedores de categorías, proveedores y bodegas, y registro de cambios y de errores del sistema." },
        ],
        secciones: [
            { icono: "fa-server", titulo: "Despliegue", texto: "Desplegué el sistema en un VPS con Ubuntu 24.04, configuré el dominio, el DNS y el certificado SSL, y dejé respaldos diarios automáticos de la información." },
        ],
        notaCapturas: "Tomadas del sistema levantado en local con datos de ejemplo.",
        capturas: [
            { img: "img/proyectos/distribuidora/cap2.png", alt: "Pantalla de caja con productos y carrito", texto: "Caja: productos por presentación y carrito con forma de pago." },
            { img: "img/proyectos/distribuidora/cap1.png", alt: "Dashboard con ventas del día y del mes", texto: "Dashboard: ventas del día y del mes, ventas por forma de pago y stock crítico." },
            { img: "img/proyectos/distribuidora/cap3.png", alt: "Inventario con presentaciones y stock por bodega", texto: "Inventario: precios por presentación y stock por bodega y local." },
            { img: "img/proyectos/distribuidora/cap4.png", alt: "Listado de boletas y notas de crédito", texto: "Documentos: boletas y notas de crédito con filtros." },
            { img: "img/proyectos/distribuidora/cap5.png", alt: "Administración de roles", texto: "Roles: administrador, vendedor y bodega." },
        ],
    },

    "gestion-administrativa": {
        titulo: "Sistema de gestión para una escuela de conductores",
        estado: "En producción",
        intro: "Sistema interno que desarrollé como Desarrollador de Sistemas entre marzo de 2025 y marzo de 2026 para una escuela de conductores con 3 sucursales. Digitalizó de extremo a extremo la operación diaria y hoy está en producción.",
        tecnologias: ["Laravel", "PHP", "MySQL", "JavaScript", "Git"],
        desafio:
            "La escuela manejaba ventas, caja, matrícula, emisión de certificados oficiales y cobranza con procesos manuales que consumían horas administrativas, repartidos en 3 sucursales.",
        modulos: [
            { icono: "fa-cash-register", titulo: "Ventas y caja", texto: "Ventas y caja unificadas en un solo módulo, con arqueo y cierre diario automatizados." },
            { icono: "fa-certificate", titulo: "Certificados oficiales", texto: "Llenado e impresión automática de certificados sobre el papel oficial de Casa de Moneda." },
            { icono: "fa-bell", titulo: "Cobranza", texto: "Módulo de cobranza con notificaciones automáticas a los alumnos con deuda." },
            { icono: "fa-credit-card", titulo: "Pagos en línea", texto: "Integración con Transbank Webpay Plus para que los alumnos paguen a distancia, a cualquier hora." },
            { icono: "fa-building", titulo: "Multi-sede", texto: "Administración centralizada de las 3 sucursales desde un solo sistema." },
            { icono: "fa-user-shield", titulo: "Usuarios, roles y permisos", texto: "Roles configurables con permisos granulares por menú y por acción." },
        ],
        secciones: [
            {
                icono: "fa-chart-line",
                titulo: "Resultados",
                lista: [
                    "Emisión de certificados de ~3 a ~20 por minuto (6 veces más rápido).",
                    "40% menos tiempo de procesamiento de transacciones al unificar ventas y caja.",
                    "50% más de recuperación de deuda con la cobranza automática.",
                    "El doble de alcance de cobros con el pago en línea disponible 24/7.",
                ],
            },
        ],
        notaCapturas: "",
        capturas: [
            { img: "img/proyectos/gestion_administrativa/cap1.png", alt: "Inicio con accesos a los módulos del sistema", texto: "Inicio: accesos a alumnos, instructores, pagos, registros, certificados y auditoría." },
            { img: "img/proyectos/gestion_administrativa/cap2.png", alt: "Panel de administración con mantenedores", texto: "Administración: mantenedores de usuarios, roles, cursos, sucursales, formas de pago y más." },
            { img: "img/proyectos/gestion_administrativa/cap3.png", alt: "Formulario para crear un rol con permisos", texto: "Roles: permisos por menú y por acción." },
        ],
    },

    nibink: {
        titulo: "NibInk: plataforma para escritores",
        estado: "En desarrollo",
        intro: "Plataforma que estoy construyendo de forma independiente desde 2025 para ayudar a escritores a organizar todo el ciclo de sus proyectos, desde la planificación hasta la publicación.",
        tecnologias: ["Laravel", "PHP", "MySQL", "JavaScript", "Docker", "TipTap"],
        desafio:
            "Un autor suele tener sus capítulos, personajes, notas y plazos repartidos en documentos y apps distintas. NibInk junta todo en un solo lugar: libros, capítulos, personajes, elementos del mundo, notas y estadísticas.",
        modulos: [
            { icono: "fa-book", titulo: "Biblioteca", texto: "Obras organizadas por estado (planificación, borrador, en curso, en revisión, completado, publicado y archivado) con su avance." },
            { icono: "fa-pen-nib", titulo: "Editor de manuscritos", texto: "Editor de texto enriquecido con TipTap; el contenido de cada capítulo se guarda como JSON de ProseMirror." },
            { icono: "fa-users", titulo: "Personajes y elementos", texto: "Fichas de personajes con imagen y elementos del mundo de cada obra; los personajes se pueden reutilizar entre libros." },
            { icono: "fa-note-sticky", titulo: "Notas del autor", texto: "Notas estilo post-it con color, destacadas y reordenables arrastrándolas." },
            { icono: "fa-calendar-days", titulo: "Calendario y metas", texto: "Calendario de plazos y eventos, y progreso diario hacia las metas de escritura." },
        ],
        secciones: [
            {
                icono: "fa-code",
                titulo: "Decisiones técnicas",
                lista: [
                    "Modelo de datos diseñado desde cero en más de 19 migraciones.",
                    "Patrón CRUD compartido entre módulos con un modal global, validación con JustValidate y actualizaciones por AJAX.",
                    "Global Scopes de Eloquent para el borrado lógico y para que cada usuario vea solo sus propias obras.",
                    "Pestañas del detalle de cada obra que cargan por AJAX y se sincronizan entre sí.",
                ],
            },
        ],
        notaCapturas: "Datos de ejemplo.",
        capturas: [
            { img: "img/proyectos/mi_autor/cap2.png", alt: "Inicio con obras recientes, progreso diario y próximos eventos", texto: "Inicio: obras recientes, progreso diario y próximos eventos." },
            { img: "img/proyectos/mi_autor/cap4.png", alt: "Biblioteca con filtros por estado", texto: "Biblioteca: obras filtradas por estado." },
            { img: "img/proyectos/mi_autor/cap5.png", alt: "Detalle de una obra", texto: "Detalle de una obra con sus pestañas de capítulos, personajes, elementos y notas." },
            { img: "img/proyectos/mi_autor/cap6.png", alt: "Notas del autor estilo post-it", texto: "Notas del autor." },
            { img: "img/proyectos/mi_autor/cap3.png", alt: "Calendario de escritura", texto: "Calendario de plazos y metas." },
            { img: "img/proyectos/mi_autor/cap1.png", alt: "Pantalla de inicio de sesión", texto: "Inicio de sesión." },
        ],
    },
};

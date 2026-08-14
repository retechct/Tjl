const whatsappBase = "https://wa.me/56964157953";

const serviceLinks = [
  { key: "dtf", label: "DTF", href: "dtf.html" },
  { key: "sublimacion", label: "Sublimación", href: "sublimacion.html" },
  { key: "vinilo", label: "Vinilo", href: "vinilo.html" },
  { key: "letreros", label: "Letreros", href: "letreros.html" },
  { key: "adhesivos", label: "Adhesivos", href: "adhesivos.html" },
  { key: "papeleria", label: "Papelería", href: "papeleria.html" },
  { key: "regalos", label: "Regalos corporativos", href: "regalos-corporativos.html" }
];

const services = {
  dtf: {
    eyebrow: "DTF Direct To Film",
    title: "DTF full color con gran detalle y excelente duración.",
    summary: "Estampados vibrantes para poleras, hoodies, bolsas, uniformes y merch. El diseño se imprime en una película especial y luego se transfiere a la prenda con calor.",
    image: "assets/dtf.jpeg",
    alt: "Estampado DTF full color sobre prenda",
    href: "dtf.html",
    cta: "Hola TJL Graphics, quiero cotizar DTF. Les enviaré diseño, tamaño y cantidad.",
    highlights: ["Full color + degradados", "Buena elasticidad", "Desde 1 unidad"],
    includes: ["Estampado alta calidad", "Aplicación sobre prenda", "Revisión de archivo si hace falta"],
    benefits: [
      { icon: "palette", title: "Colores intensos", text: "Impresión vibrante con alto nivel de saturación y buen detalle." },
      { icon: "washing-machine", title: "Alta duración", text: "Resiste múltiples lavados con el cuidado correcto." },
      { icon: "shield-check", title: "No se cuartea", text: "Mayor resistencia frente al uso constante y movimiento de la tela." },
      { icon: "shirt", title: "Flexible", text: "Se adapta bien al movimiento de la prenda sin perder definición." },
      { icon: "scan-search", title: "Detalle fino", text: "Ideal para líneas delgadas, degradados y diseños complejos." },
      { icon: "timer", title: "Producción rápida", text: "Proceso ágil para pedidos pequeños, medianos o por volumen." }
    ],
    ideal: [
      ["Emprendedores", "Lanza tu marca con calidad profesional."],
      ["Equipos y uniformes", "Logos nítidos y resistentes al uso."],
      ["Eventos", "Poleras para actividades, campañas y ferias."],
      ["Merch", "Diseños full color que destacan."]
    ],
    quote: ["Envía tu diseño en PNG o PDF.", "Indica tamaño y cantidad.", "Cuéntanos el tipo de prenda."],
    faq: [
      ["¿En qué telas funciona mejor?", "Funciona excelente en algodón, mezclas y varias telas sintéticas. Mientras más lisa y estable sea la superficie, mejor se verá el detalle."],
      ["¿Sirve para algodón y poliéster?", "Sí. DTF se usa muy bien en algodón, poliéster, mezclas y prendas deportivas."],
      ["¿Hacen desde 1 unidad?", "Sí. También se puede cotizar por volumen cuando necesitas más cantidad."],
      ["¿Pueden diseñarlo ustedes?", "Sí. Pueden crear o ajustar tu archivo para que quede listo para DTF."]
    ]
  },
  sublimacion: {
    eyebrow: "Sublimación",
    title: "Sublimación full color integrada al material.",
    summary: "Técnica ideal para poliéster claro, ropa deportiva, tazones, botellas y productos personalizados. La tinta queda integrada, sin relieve y con alta definición.",
    image: "assets/sublimacion.jpeg",
    alt: "Producto personalizado con sublimación",
    href: "sublimacion.html",
    cta: "Hola TJL Graphics, quiero cotizar sublimación. Les enviaré producto, cantidad y diseño.",
    highlights: ["Sin relieve", "Colores permanentes", "Poliéster + productos"],
    includes: ["Impresión full color", "Preparación de archivo", "Recomendación según material"],
    benefits: [
      { icon: "palette", title: "Full color", text: "Colores vivos y alta definición en diseños con sombras o degradados." },
      { icon: "layers", title: "Integrado a la tela", text: "La tinta se fija en la fibra y no se despega." },
      { icon: "washing-machine", title: "Alta duración", text: "Mantiene color y calidad con cuidados normales." },
      { icon: "hand", title: "Sin relieve", text: "Acabado suave, limpio y cómodo al tacto." },
      { icon: "scan-search", title: "Detalle fino", text: "Muy buena respuesta para composiciones complejas." },
      { icon: "timer", title: "Producción rápida", text: "Tiempos ágiles según producto, stock y cantidad." }
    ],
    ideal: [
      ["Poleras poliéster", "Full color, sin relieve y duradero."],
      ["Ropa deportiva", "Ideal para uniformes y equipos."],
      ["Tazones", "Perfecto para regalos y merch."],
      ["Botellas", "Personalización limpia y profesional."]
    ],
    quote: ["Indica si es prenda, tazón, botella u otro producto.", "Envía tamaño, cantidad y color del material.", "Adjunta tu diseño en buena calidad."],
    faq: [
      ["¿En qué prendas funciona mejor?", "Funciona mejor en prendas de poliéster, idealmente claras o blancas."],
      ["¿Sirve para algodón?", "No es la mejor opción para algodón. Para algodón conviene DTF."],
      ["¿Puedo sublimar tazones y botellas?", "Sí, según disponibilidad y tipo de material."],
      ["¿Pueden diseñarlo ustedes?", "Sí. Pueden crear o adaptar el archivo para sublimación."]
    ]
  },
  vinilo: {
    eyebrow: "Vinilo textil",
    title: "Vinilo textil con corte preciso y acabado profesional.",
    summary: "Personalización limpia y resistente para logos simples, nombres, números, uniformes, poleras deportivas y diseños en colores sólidos.",
    image: "assets/vinilo.jpeg",
    alt: "Vinilo textil con corte preciso",
    href: "vinilo.html",
    cta: "Hola TJL Graphics, quiero cotizar vinilo textil. Tengo diseño, color, tamaño y cantidad.",
    highlights: ["Corte preciso", "Colores sólidos", "Uniformes y equipos"],
    includes: ["Corte HTV", "Aplicación por calor", "Ajuste de diseño simple"],
    benefits: [
      { icon: "scissors", title: "Corte preciso", text: "Textos, logos y formas limpias con terminación prolija." },
      { icon: "washing-machine", title: "Alta duración", text: "Resiste uso y lavados con buen cuidado." },
      { icon: "target", title: "Acabado pro", text: "Resultado ordenado y nítido para prendas corporativas." },
      { icon: "shirt", title: "Uniformes", text: "Nombres, números y logos para equipos o empresas." },
      { icon: "swatch-book", title: "Colores sólidos", text: "Perfecto para diseños planos sin degradados." },
      { icon: "timer", title: "Entrega ágil", text: "Buen flujo para series chicas y medianas." }
    ],
    ideal: [
      ["Uniformes", "Logos simples y durables."],
      ["Nombres y números", "Equipos deportivos y poleras personalizadas."],
      ["Diseños limpios", "Textos, símbolos y formas sólidas."],
      ["Pedidos rápidos", "Series chicas o medianas."]
    ],
    quote: ["Envía tu diseño en PNG, PDF o SVG.", "Indica color de vinilo y tamaño.", "Cuéntanos cantidad y tipo de prenda."],
    faq: [
      ["¿En qué telas funciona mejor?", "Funciona muy bien en algodón, poliéster y mezclas que soporten calor."],
      ["¿Sirve para diseños con degradados?", "No es lo ideal. Para degradados o full color conviene DTF."],
      ["¿Hacen desde 1 unidad?", "Sí. También se puede cotizar por equipos o volumen."],
      ["¿Pueden adaptar mi logo?", "Sí. Se puede simplificar y preparar para corte."]
    ]
  },
  letreros: {
    eyebrow: "Letreros y pendones",
    title: "Pendones publicitarios de alta calidad para destacar tu marca.",
    summary: "Impresión nítida, colores potentes y terminaciones profesionales para negocios, ferias, vitrinas, eventos y señalética.",
    image: "assets/letreros.jpeg",
    alt: "Pendón publicitario impreso",
    href: "letreros.html",
    cta: "Hola TJL Graphics, quiero cotizar letreros o pendones. Les enviaré medidas, cantidad y uso.",
    highlights: ["Alta visibilidad", "Interior o exterior", "Terminación pro"],
    includes: ["Pendones normales", "Pendones colgantes", "Pendones luminosos o señalética según requerimiento"],
    benefits: [
      { icon: "rectangle-horizontal", title: "Pendones normales", text: "Impresión nítida para promociones, ferias y puntos de venta." },
      { icon: "panel-top", title: "Pendones colgantes", text: "Livianos, prolijos y fáciles de instalar en locales." },
      { icon: "lightbulb", title: "Pendones luminosos", text: "Mayor impacto visual en interiores o de noche." },
      { icon: "pen-tool", title: "Diseño o ajuste", text: "Preparación de medidas, sangrado y jerarquía visual." },
      { icon: "shield", title: "Material resistente", text: "Opciones para interior o exterior según exposición." },
      { icon: "timer", title: "Entrega rápida", text: "Plazo confirmado según medidas y cantidad." }
    ],
    ideal: [
      ["Locales y vitrinas", "Promos, precios y servicios visibles."],
      ["Ferias y eventos", "Stand armado con presencia profesional."],
      ["Colgantes", "Comunicación interior ordenada."],
      ["Luminosos", "Mayor impacto visual."]
    ],
    quote: ["Envía medidas de ancho por alto.", "Indica cantidad y lugar de instalación.", "Adjunta diseño o solicita armado gráfico."],
    faq: [
      ["¿Qué tipos trabajan?", "Pendón PVC, opciones para interior y exterior, y terminaciones según instalación."],
      ["¿Sirve para exterior?", "Sí, usando material apto y terminación recomendada."],
      ["¿Incluye ojillos o bastón?", "Se puede incluir según el tipo de pendón y forma de instalación."],
      ["¿Hacen diseño?", "Sí. Pueden crear o ajustar el diseño para impresión."]
    ]
  },
  adhesivos: {
    eyebrow: "Adhesivos troquelados",
    title: "Stickers a medida, full color y con corte preciso.",
    summary: "Adhesivos personalizados para packaging, vitrinas, productos, eventos y promociones. Alta adherencia y terminación profesional.",
    image: "assets/adhesivos.jpeg",
    alt: "Adhesivo troquelado full color",
    href: "adhesivos.html",
    cta: "Hola TJL Graphics, quiero cotizar adhesivos troquelados. Les enviaré diseño, medidas y cantidad.",
    highlights: ["Corte a la forma", "Full color", "Desde 1 metro"],
    includes: ["Stickers troquelados", "Impresión de alta definición", "Opción interior o exterior"],
    benefits: [
      { icon: "scissors", title: "Corte troquelado", text: "Contorno a medida según tu diseño." },
      { icon: "palette", title: "Full color nítido", text: "Alta definición con colores intensos y detalles finos." },
      { icon: "magnet", title: "Alta adherencia", text: "Se pega firme sobre vidrio, plástico, metal, cajas y envases." },
      { icon: "droplets", title: "Resistente", text: "Buena durabilidad para uso diario y opción exterior según necesidad." },
      { icon: "ruler", title: "Desde 1 metro", text: "Producción flexible para partir sin grandes cantidades." },
      { icon: "timer", title: "Producción rápida", text: "Tiempos eficientes según tamaño y cantidad." }
    ],
    ideal: [
      ["Packaging", "Etiquetas para cajas, bolsas y envases."],
      ["Vitrinas", "Promos, horarios y señalética adhesiva."],
      ["Emprendedores", "Marca tus productos con estilo profesional."],
      ["Eventos", "Regalos, stickers y campañas."]
    ],
    quote: ["Envía diseño en PNG, PDF o AI.", "Indica medidas y cantidad.", "Dinos si será para interior o exterior."],
    faq: [
      ["¿Qué es un adhesivo troquelado?", "Es un sticker impreso y cortado siguiendo el contorno de tu diseño."],
      ["¿Dónde se pega mejor?", "En superficies lisas y limpias como vidrio, plástico, metal, notebooks, envases y cajas."],
      ["¿Venden desde 1 metro?", "Sí. Para volumen también se puede mejorar el precio."],
      ["¿Pueden diseñarlo?", "Sí. Pueden crear o ajustar márgenes, sangrado y calidad."]
    ]
  },
  papeleria: {
    eyebrow: "Papelería corporativa",
    title: "Flyers, tarjetas y piezas impresas con presentación premium.",
    summary: "Diseños profesionales listos para imprimir: tarjetas, volantes, catálogos, dípticos, trípticos, hojas carta, sobres, stickers y más.",
    image: "assets/papeleria.webp",
    alt: "Papelería corporativa con tarjetas y piezas impresas",
    href: "papeleria.html",
    cta: "Hola TJL Graphics, quiero cotizar papelería corporativa. Les enviaré pieza, medidas, cantidad y terminación.",
    highlights: ["Impresión nítida", "Terminaciones", "Desde 1 unidad"],
    includes: ["Tarjetas y flyers", "Dípticos, trípticos y catálogos", "Hojas, sobres y stickers"],
    benefits: [
      { icon: "printer", title: "Impresión nítida", text: "Textos definidos e imágenes claras." },
      { icon: "palette", title: "Colores profesionales", text: "Color consistente para una marca sólida." },
      { icon: "badge-check", title: "Terminaciones premium", text: "Opciones mate, brillo, barniz UV y más." },
      { icon: "ruler", title: "Cortes precisos", text: "Guillotina o troquelado según formato." },
      { icon: "pen-tool", title: "Diseño que vende", text: "Composición clara y jerarquía visual." },
      { icon: "timer", title: "Entrega rápida", text: "Procesos ágiles según producto y cantidad." }
    ],
    ideal: [
      ["Empresas y pymes", "Imagen seria y confiable."],
      ["Emprendedores", "Material listo para vender y presentarte."],
      ["Promociones", "Flyers y volantes para campañas."],
      ["Eventos y ferias", "Folletos, tarjetas y material informativo."]
    ],
    quote: ["Cuéntanos qué pieza necesitas y sus medidas.", "Indica cantidad, papel y terminación.", "Envía logo, textos y diseño si los tienes."],
    faq: [
      ["¿Qué tipos de papelería hacen?", "Tarjetas, flyers, dípticos, trípticos, catálogos, stickers, hojas membretadas, sobres y más."],
      ["¿Qué formato envío?", "PDF listo para imprimir, AI, PSD o imagen en alta resolución."],
      ["¿Pueden imprimir desde 1 unidad?", "Sí, en varios productos. Para volumen mejora el precio."],
      ["¿Hacen diseño?", "Sí. Pueden preparar márgenes, sangrado y composición final."]
    ]
  },
  regalos: {
    eyebrow: "Regalos corporativos",
    title: "Detalles personalizados para clientes, equipos y eventos.",
    summary: "Productos con tu marca y presentación profesional: tazones, botellas, libretas, lápices, llaveros, stickers, cajas y kits a medida.",
    image: "assets/regalos.webp",
    alt: "Regalos corporativos personalizados",
    href: "regalos-corporativos.html",
    cta: "Hola TJL Graphics, quiero cotizar regalos corporativos. Les enviaré producto, cantidad y logo.",
    highlights: ["Logo + nombres", "Packs a medida", "Envíos a regiones"],
    includes: ["Tazones, botellas y libretas", "Llaveros, stickers, cajas y sets", "Merch para eventos y campañas"],
    benefits: [
      { icon: "sparkles", title: "Impacto de marca", text: "Tu logo en un detalle útil que la gente recuerda." },
      { icon: "badge-check", title: "Presentación premium", text: "Acabados limpios para empresas y eventos." },
      { icon: "palette", title: "Personalización total", text: "Colores, frases, nombres y diseños adaptados." },
      { icon: "package", title: "Sets a medida", text: "Packs según presupuesto y objetivo." },
      { icon: "building-2", title: "Ideal para empresas", text: "Clientes, equipos, aniversarios y campañas." },
      { icon: "timer", title: "Producción rápida", text: "Plazos coordinados según cantidad y fecha objetivo." }
    ],
    ideal: [
      ["Empresas", "Detalles para clientes y proveedores."],
      ["Equipos", "Bienvenida, reconocimientos y aniversarios."],
      ["Eventos", "Ferias, activaciones y regalos para asistentes."],
      ["Sets personalizados", "Packs a medida según objetivo."]
    ],
    quote: ["Cuéntanos el producto o set.", "Indica cantidad y fecha objetivo.", "Envía logo o diseño en PNG, PDF o AI."],
    faq: [
      ["¿Qué regalos trabajan?", "Mugs, botellas, termos, libretas, agendas, bolsas, mochilas y más según disponibilidad."],
      ["¿Se puede personalizar con mi logo?", "Sí. Se personaliza con técnica recomendada según producto."],
      ["¿Hacen pocas unidades?", "Sí. Para pedidos más grandes se cotiza precio por volumen."],
      ["¿Pueden armar packs?", "Sí. Se pueden armar kits personalizados con presentación profesional."]
    ]
  }
};

const designWeb = {
  eyebrow: "Diseño & Web",
  title: "Logos, marcas y páginas web listas para vender.",
  summary: "Identidad profesional, diseño moderno y web responsive para que tu negocio se vea serio, claro y encontrable.",
  image: "assets/diseno-web.png",
  alt: "Diseño web y branding",
  cta: "Hola TJL Graphics, quiero cotizar diseño de logo y/o página web. Les enviaré rubro, marca y referencias.",
  benefits: [
    { icon: "pen-tool", title: "Diseño de logotipo", text: "Propuestas, ajustes y versiones para impresión y digital." },
    { icon: "swatch-book", title: "Manual básico", text: "Colores y tipografías para mantener coherencia visual." },
    { icon: "monitor-smartphone", title: "Web responsive", text: "Página clara, moderna y adaptada a móvil." },
    { icon: "message-circle", title: "Conversión", text: "Botón a WhatsApp, formulario y secciones pensadas para vender." },
    { icon: "search", title: "SEO básico", text: "Estructura inicial para que tu negocio sea encontrable." },
    { icon: "files", title: "Archivos listos", text: "Formatos útiles para redes, web e imprenta." }
  ],
  faq: [
    ["¿Qué incluye un logo?", "Logo principal, versiones blanco/negro, paleta de colores y tipografías. Se pueden sumar piezas extra."],
    ["¿Qué incluye el diseño web?", "Diseño moderno, versión móvil, secciones claras, WhatsApp, formulario, SEO básico y páginas extra según alcance."],
    ["¿Necesito tener logo?", "No. Se puede crear una identidad básica o trabajar logo y web juntos."],
    ["¿La web queda editable?", "Sí. Se puede dejar en panel editable o coordinar mantenimiento."]
  ]
};

const promotions = [
  {
    tag: "Starter Pack",
    title: "Emprendedor",
    text: "Ideal para etiquetar productos y packaging.",
    items: ["Adhesivos troquelados a medida.", "Full color con corte preciso.", "Recomendado para envases y cajas."],
    message: "Hola TJL Graphics, quiero cotizar el Starter Pack Emprendedor."
  },
  {
    tag: "Marca Pack",
    title: "Branding",
    text: "Para vitrinas, bolsas, cajas y presencia de marca.",
    items: ["Adhesivos troquelados y opciones por volumen.", "Alta adherencia en superficies lisas.", "Ideal para tiendas y puntos de venta."],
    message: "Hola TJL Graphics, quiero cotizar el Marca Pack Branding."
  },
  {
    tag: "Promo Pack",
    title: "Evento",
    text: "Perfecto para ferias, lanzamientos y activaciones.",
    items: ["Adhesivos para regalos, merch o stands.", "Full color nítido.", "Descuento por cantidad a confirmar."],
    message: "Hola TJL Graphics, quiero cotizar el Promo Pack Evento."
  },
  {
    tag: "Pro Pack",
    title: "Volumen",
    text: "Para empresas y producción continua.",
    items: ["Grandes cantidades.", "Optimizado para mejor costo unitario.", "Producción rápida según stock y agenda."],
    message: "Hola TJL Graphics, quiero cotizar el Pro Pack Volumen."
  }
];

function encodeWhatsApp(message) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderShell() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  const serviceMenu = serviceLinks.map((item) => `<a href="${item.href}">${item.label}</a>`).join("");
  const isActive = (href) => current === href ? "is-active" : "";

  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip-link" href="#page-root">Saltar al contenido</a>
    <header class="site-header" data-header>
      <a class="brand" href="index.html" aria-label="Ir al inicio">
        <img src="assets/logo.png" alt="TJL Graphics Soluciones Gráficas">
      </a>
      <nav class="site-nav" id="site-nav" aria-label="Navegación principal">
        <a class="${isActive("index.html")}" href="index.html">Inicio</a>
        <details class="nav-dropdown">
          <summary>Servicios</summary>
          <div class="dropdown-menu">
            <a href="servicios.html">Todos los servicios</a>
            ${serviceMenu}
          </div>
        </details>
        <a class="${isActive("diseno-web.html")}" href="diseno-web.html">Diseño & Web</a>
        <a class="${isActive("promociones.html")}" href="promociones.html">Promociones</a>
        <a class="${isActive("contacto.html")}" href="contacto.html">Contacto</a>
      </nav>
      <div class="header-actions">
        <a class="icon-button icon-button--text" href="${encodeWhatsApp("Hola TJL Graphics, quiero cotizar un trabajo.")}" target="_blank" rel="noopener">
          <i data-lucide="message-circle" aria-hidden="true"></i>
          <span>Cotiza ahora</span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Abrir menú" aria-controls="site-nav" aria-expanded="false" data-menu-toggle>
          <i data-lucide="menu" aria-hidden="true"></i>
        </button>
      </div>
    </header>
  `);

  document.body.insertAdjacentHTML("beforeend", `
    <div class="page-transition" aria-hidden="true"></div>
    <a class="floating-whatsapp" href="${encodeWhatsApp("Hola TJL Graphics, quiero cotizar un trabajo.")}" target="_blank" rel="noopener" aria-label="Cotizar por WhatsApp">
      <i data-lucide="message-circle" aria-hidden="true"></i>
    </a>
    <footer class="site-footer">
      <img src="assets/logo.png" alt="TJL Graphics" loading="lazy" decoding="async">
      <p>Soluciones gráficas para marcas, empresas y emprendedores.</p>
      <nav aria-label="Navegación secundaria">
        <a href="servicios.html">Servicios</a>
        <a href="promociones.html">Promociones</a>
        <a href="diseno-web.html">Diseño & Web</a>
        <a href="contacto.html">Contacto</a>
      </nav>
    </footer>
  `);
}

function renderServiceStrip() {
  return `
    <section class="service-strip reveal" aria-label="Servicios destacados">
      ${serviceLinks.map((item) => `<a href="${item.href}">${item.label}</a>`).join("")}
      <a href="diseno-web.html">Diseño web</a>
    </section>
  `;
}

function renderShirtViewer({ compact = false, initialLook = 0 } = {}) {
  const looks = [
    { label: "DTF", color: "#111318" },
    { label: "Sublimación", color: "#f2f4f7" },
    { label: "Vinilo", color: "#005ea8" }
  ];

  return `
    <div class="shirt-viewer${compact ? " shirt-viewer--compact" : ""}" data-shirt-viewer data-shirt-initial="${initialLook}" data-shirt-layout="${compact ? "compact" : "showcase"}">
      <div class="shirt-viewer__canvas-wrap">
        <canvas class="shirt-viewer__canvas" aria-label="Polera tridimensional personalizada de TJL Graphics"></canvas>
        <div class="shirt-viewer__loader" aria-hidden="true"><span></span></div>
        <div class="shirt-viewer__next" aria-hidden="true">
          <span>Siguiente</span>
          <strong data-shirt-next-name>${looks[(initialLook + 1) % looks.length].label}</strong>
        </div>
      </div>
      <div class="shirt-viewer__details" aria-live="polite">
        <span>Acabado seleccionado</span>
        <strong data-shirt-look-name>${looks[initialLook]?.label || looks[0].label}</strong>
      </div>
    </div>
  `;
}

function renderHome() {
  const root = document.getElementById("page-root");
  root.innerHTML = `
    <div class="home-hero-shell" data-home-hero-shell>
      <section class="hero" id="inicio" aria-labelledby="hero-title" data-home-hero>
        <div class="hero-overlay" aria-hidden="true"></div>
        <div class="hero-inner">
          <div class="hero-copy reveal">
            <p class="eyebrow"><span aria-hidden="true"></span>Producción gráfica en Recoleta</p>
            <h1 id="hero-title">Hacemos visible <span class="hero-title__accent">el valor de tu marca.</span></h1>
            <p class="hero-text">Impresión, estampado y comunicación visual con terminaciones profesionales para empresas, marcas y proyectos que quieren destacar.</p>
            <div class="hero-actions">
              <a class="button button--primary" href="${encodeWhatsApp("Hola TJL Graphics, quiero cotizar. Mi idea es:")}" target="_blank" rel="noopener">
                <i data-lucide="send" aria-hidden="true"></i>
                Cotizar por WhatsApp
              </a>
              <a class="button button--ghost" href="servicios.html">
                <i data-lucide="layers-3" aria-hidden="true"></i>
                Ver servicios
              </a>
            </div>
          </div>
          <div class="hero-stage reveal" data-shirt-stage aria-label="Polera personalizada en tres dimensiones">
            <div class="hero-stage__counter" aria-hidden="true"><span data-shirt-current>01</span><span>03</span></div>
            ${renderShirtViewer()}
          </div>
          <aside class="hero-proof reveal" aria-label="Datos de servicio">
            <div class="hero-proof__intro"><i data-lucide="badge-check" aria-hidden="true"></i><span>Producción flexible y atención directa</span></div>
            <div class="hero-proof__grid">
              <div><strong data-count-to="8">0</strong><span>áreas de servicio</span></div>
              <div><strong data-count-to="1">0</strong><span>unidad para comenzar</span></div>
              <div><strong>Chile</strong><span>envíos a regiones</span></div>
            </div>
          </aside>
        </div>
        <span class="hero-scroll-cue" aria-hidden="true"><span></span></span>
      </section>
    </div>
    ${renderServiceStrip()}
    ${renderStudioShowcase()}
    <section class="section services" aria-labelledby="home-services-title">
      <div class="section-heading reveal">
        <p class="section-kicker">Servicios</p>
        <h2 id="home-services-title">Producción gráfica con mirada de estudio creativo.</h2>
        <p>La home presenta la marca; cada servicio conserva su propia página con el detalle completo.</p>
      </div>
      <div class="service-card-list">
        ${Object.values(services).map(renderServiceCard).join("")}
        ${renderMiniCard("Diseño & Web", "Logos, identidad visual y páginas web responsive.", "diseno-web.html", "monitor-smartphone")}
      </div>
    </section>
    <section class="section values" aria-labelledby="values-title">
      <div class="section-heading reveal">
        <p class="section-kicker">Por qué TJL</p>
        <h2 id="values-title">Calidad, rapidez y compromiso.</h2>
      </div>
      ${renderValues()}
    </section>
    <section class="cta-panel" aria-labelledby="cta-title">
      <div class="cta-copy reveal">
        <p class="section-kicker">Cotización directa</p>
        <h2 id="cta-title">¿Listo para llevar tu marca al siguiente nivel?</h2>
        <p>Cuéntanos tu idea y te ayudamos con impresión, diseño o material corporativo.</p>
        <a class="button button--primary" href="${encodeWhatsApp("Hola TJL Graphics, quiero cotizar. Mi idea es:")}" target="_blank" rel="noopener">
          <i data-lucide="message-circle" aria-hidden="true"></i>
          Cotiza ahora
        </a>
      </div>
      <img class="cta-image reveal" src="assets/plotter.png" alt="Plotter TJL Graphics" loading="lazy" decoding="async">
    </section>
  `;
}

function renderStudioShowcase() {
  return `
    <section class="studio-showcase" aria-labelledby="studio-title">
      <div class="studio-showcase__copy reveal">
        <p class="section-kicker">Estudio gráfico</p>
        <h2 id="studio-title">Una presencia visual que se siente hecha a medida.</h2>
        <p>Impresión, identidad y piezas comerciales con una estética más fina: contrastes limpios, composición editorial y materiales reales como protagonistas.</p>
        <a class="text-link" href="servicios.html">Explorar servicios</a>
      </div>
      <div class="studio-wall reveal" aria-label="Galería de trabajos">
        <figure class="studio-wall__item studio-wall__item--tall">
          <img src="assets/dtf.jpeg" alt="Aplicación DTF full color" loading="lazy" decoding="async">
          <figcaption>DTF full color</figcaption>
        </figure>
        <figure class="studio-wall__item">
          <img src="assets/adhesivos.jpeg" alt="Adhesivos troquelados" loading="lazy" decoding="async">
          <figcaption>Adhesivos</figcaption>
        </figure>
        <figure class="studio-wall__item">
          <img src="assets/papeleria.webp" alt="Papelería corporativa" loading="lazy" decoding="async">
          <figcaption>Papelería</figcaption>
        </figure>
      </div>
    </section>
  `;
}

function renderServicesOverview() {
  const root = document.getElementById("page-root");
  root.innerHTML = `
    ${renderPageHero({
      eyebrow: "Servicios",
      title: "Soluciones gráficas organizadas por necesidad.",
      summary: "Elige el servicio que necesitas y entra a su página con beneficios, usos ideales, requisitos para cotizar y preguntas frecuentes.",
      image: "assets/hero-print-shop.png",
      alt: "Taller de impresión TJL Graphics",
      ctaText: "Cotizar un trabajo",
      ctaHref: encodeWhatsApp("Hola TJL Graphics, quiero cotizar un trabajo.")
    })}
    ${renderServiceStrip()}
    <section class="section services" aria-labelledby="services-title">
      <div class="section-heading reveal">
        <p class="section-kicker">Catálogo</p>
        <h2 id="services-title">Páginas separadas para cada servicio principal.</h2>
      </div>
      <div class="service-card-list">
        ${Object.values(services).map(renderServiceCard).join("")}
        ${renderMiniCard("Bordado corporativo", "Uniformes y prendas con identidad profesional, resistentes y elegantes.", "contacto.html", "shirt")}
        ${renderMiniCard("Impresiones gráficas", "Material impreso para comunicar, vender y presentar tu negocio.", "contacto.html", "printer")}
        ${renderMiniCard("Diseño gráfico", "Ajuste, creación y preparación de archivos para producción.", "diseno-web.html", "pen-tool")}
      </div>
    </section>
  `;
}

function renderServicePage(key) {
  const service = services[key] || services.dtf;
  const root = document.getElementById("page-root");

  root.innerHTML = `
    ${renderPageHero({
      eyebrow: service.eyebrow,
      title: service.title,
      summary: service.summary,
      image: service.image,
      alt: service.alt,
      ctaText: "Cotizar este servicio",
      ctaHref: encodeWhatsApp(service.cta),
      secondaryText: "Ver todos los servicios",
      secondaryHref: "servicios.html"
    })}
    ${renderServiceStrip()}
    <section class="section service-page" aria-labelledby="benefits-title">
      <div class="section-heading reveal">
        <p class="section-kicker">Beneficios</p>
        <h2 id="benefits-title">${service.eyebrow}: beneficios y aplicaciones.</h2>
      </div>
      <div class="feature-grid">
        ${service.benefits.map(renderFeatureCard).join("")}
      </div>
    </section>
    <section class="split-section" aria-labelledby="quote-title">
      <div class="split-copy reveal">
        <p class="section-kicker">Incluye</p>
        <h2>Qué puedes pedir</h2>
        <ul class="marked-list">${service.includes.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="split-copy reveal">
        <p class="section-kicker">Cómo cotizar</p>
        <h2 id="quote-title">Envíanos estos datos</h2>
        <ul class="marked-list">${service.quote.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
    </section>
    <section class="section process" aria-labelledby="ideal-title">
      <div class="section-heading reveal">
        <p class="section-kicker">Ideal para</p>
        <h2 id="ideal-title">Usos frecuentes.</h2>
      </div>
      <div class="process-steps">
        ${service.ideal.map(([title, text], index) => `
          <article class="process-step reveal">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <h3>${title}</h3>
            <p>${text}</p>
          </article>
        `).join("")}
      </div>
    </section>
    ${renderFaq(service.faq)}
    ${renderFinalCta(service.title, service.cta)}
  `;
}

function renderDesignPage() {
  const root = document.getElementById("page-root");
  root.innerHTML = `
    ${renderPageHero({
      eyebrow: designWeb.eyebrow,
      title: designWeb.title,
      summary: designWeb.summary,
      image: designWeb.image,
      alt: designWeb.alt,
      ctaText: "Cotizar diseño o web",
      ctaHref: encodeWhatsApp(designWeb.cta),
      secondaryText: "Ver servicios gráficos",
      secondaryHref: "servicios.html"
    })}
    <section class="section service-page" aria-labelledby="design-benefits-title">
      <div class="section-heading reveal">
        <p class="section-kicker">Diseño profesional</p>
        <h2 id="design-benefits-title">Identidad clara, moderna y lista para usar.</h2>
      </div>
      <div class="feature-grid">
        ${designWeb.benefits.map(renderFeatureCard).join("")}
      </div>
    </section>
    ${renderFaq(designWeb.faq)}
    ${renderFinalCta("¿Listo para lanzar tu marca online?", designWeb.cta)}
  `;
}

function renderPromotionsPage() {
  const root = document.getElementById("page-root");
  root.innerHTML = `
    ${renderPageHero({
      eyebrow: "Promociones",
      title: "Packs y ofertas para emprendedores, pymes y eventos.",
      summary: "Arma tu promoción según medidas, material y cantidad. Los valores se confirman por WhatsApp para que la cotización sea precisa.",
      image: "assets/adhesivos.jpeg",
      alt: "Adhesivos y material promocional",
      ctaText: "Cotizar una promo",
      ctaHref: encodeWhatsApp("Hola TJL Graphics, quiero cotizar una promoción.")
    })}
    <section class="section promotions" aria-labelledby="promo-title">
      <div class="section-heading reveal">
        <p class="section-kicker">Packs sugeridos</p>
        <h2 id="promo-title">Elige un punto de partida.</h2>
        <p>Los precios dependen de medidas, material, terminación y cantidad.</p>
      </div>
      <div class="promo-grid">
        ${promotions.map(renderPromoCard).join("")}
      </div>
    </section>
  `;
}

function renderContactPage() {
  const root = document.getElementById("page-root");
  root.innerHTML = `
    ${renderPageHero({
      eyebrow: "Contacto",
      title: "Escríbenos y recibe respuesta rápida.",
      summary: "Para acelerar la cotización, incluye medidas, cantidad, uso del producto y tu archivo si ya lo tienes.",
      image: "assets/plotter.png",
      alt: "Plotter TJL Graphics",
      ctaText: "Abrir WhatsApp",
      ctaHref: encodeWhatsApp("Hola TJL Graphics, quiero cotizar un trabajo.")
    })}
    <section class="contact-section" aria-labelledby="contact-title">
      <div class="contact-info reveal">
        <p class="section-kicker">Datos</p>
        <h2 id="contact-title">Contacto directo.</h2>
        <p>Atención en Calle Patronato 119, Recoleta, con coordinación por WhatsApp y correo.</p>
        <div class="contact-list">
          <a href="https://maps.google.com/?q=Calle%20Patronato%20119%2C%20Recoleta" target="_blank" rel="noopener"><i data-lucide="map-pin" aria-hidden="true"></i><span>Calle Patronato 119, Recoleta</span></a>
          <a href="https://wa.me/56964157953" target="_blank" rel="noopener"><i data-lucide="phone" aria-hidden="true"></i><span>WhatsApp: +56 9 6415 7953</span></a>
          <a href="mailto:tjlventas@gmail.com"><i data-lucide="mail" aria-hidden="true"></i><span>tjlventas@gmail.com</span></a>
          <a href="https://www.instagram.com/tjlgraphics12/" target="_blank" rel="noopener"><i data-lucide="instagram" aria-hidden="true"></i><span>Instagram: @tjlgraphics12</span></a>
          <a href="https://www.facebook.com/tjlgraphic/" target="_blank" rel="noopener"><i data-lucide="facebook" aria-hidden="true"></i><span>Facebook: /tjlgraphic</span></a>
        </div>
      </div>
      ${renderQuoteForm()}
    </section>
  `;
}

function renderPageHero({ eyebrow, title, summary, image, alt, ctaText, ctaHref, secondaryText, secondaryHref }) {
  const textileLooks = { dtf: 0, sublimacion: 1, vinilo: 2 };
  const serviceKey = document.body.dataset.service;
  const hasShirtViewer = Object.hasOwn(textileLooks, serviceKey);

  return `
    <section class="page-hero${hasShirtViewer ? " page-hero--with-3d" : ""}" aria-labelledby="page-title" style="--hero-image: url('${image}');">
      <div class="page-hero__backdrop" aria-hidden="true"></div>
      <div class="page-hero__inner">
        <div class="page-hero__copy reveal">
          <a class="breadcrumb" href="index.html">Inicio</a>
          <p class="eyebrow">${eyebrow}</p>
          <h1 id="page-title">${title}</h1>
          <p>${summary}</p>
          <div class="hero-actions">
            <a class="button button--primary" href="${ctaHref}" target="_blank" rel="noopener">
              <i data-lucide="send" aria-hidden="true"></i>
              ${ctaText}
            </a>
            ${secondaryText ? `<a class="button button--ghost" href="${secondaryHref}"><i data-lucide="arrow-right" aria-hidden="true"></i>${secondaryText}</a>` : ""}
          </div>
          <div class="page-hero__assurance" aria-label="Ventajas del servicio">
            <span><i data-lucide="scan-line" aria-hidden="true"></i>Alta definición</span>
            <span><i data-lucide="messages-square" aria-hidden="true"></i>Asesoría directa</span>
          </div>
        </div>
        ${hasShirtViewer ? `
          <div class="page-hero__media page-hero__media--3d reveal">
            ${renderShirtViewer({ compact: true, initialLook: textileLooks[serviceKey] })}
          </div>
        ` : `
          <div class="page-hero__media reveal" data-hero-stage>
            <figure class="page-hero__visual">
              <img src="${image}" alt="${alt}" fetchpriority="high" decoding="async">
              <figcaption><span>${eyebrow}</span><strong>Producción TJL Graphics</strong></figcaption>
            </figure>
            <div class="page-hero__quality" aria-hidden="true"><i data-lucide="sparkles"></i><span>Terminación profesional</span></div>
          </div>
        `}
      </div>
    </section>
  `;
}

function renderServiceCard(service) {
  return `
    <article class="service-card-link reveal">
      <a href="${service.href}">
        <img src="${service.image}" alt="${service.alt}" loading="lazy" decoding="async">
        <span>${service.eyebrow}</span>
        <h3>${service.title}</h3>
        <p>${service.summary}</p>
        <div class="chip-row">${service.highlights.map((item) => `<span>${item}</span>`).join("")}</div>
        <strong>Ver página</strong>
      </a>
    </article>
  `;
}

function renderMiniCard(title, text, href, icon) {
  return `
    <article class="info-card reveal">
      <i data-lucide="${icon}" aria-hidden="true"></i>
      <h3>${title}</h3>
      <p>${text}</p>
      <a class="text-link" href="${href}">Ver más</a>
    </article>
  `;
}

function renderFeatureCard(item) {
  return `
    <article class="value-card reveal">
      <i data-lucide="${item.icon}" aria-hidden="true"></i>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `;
}

function renderPromoCard(item) {
  return `
    <article class="promo-card reveal">
      <span class="tag">${item.tag}</span>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
      <ul class="marked-list">${item.items.map((point) => `<li>${point}</li>`).join("")}</ul>
      <a href="${encodeWhatsApp(item.message)}" target="_blank" rel="noopener">Cotizar este pack</a>
    </article>
  `;
}

function renderValues() {
  const values = [
    ["gem", "Materiales de primera calidad", "Selección de soportes, tintas y terminaciones según el uso real de cada pieza."],
    ["user-round-check", "Atención personalizada", "Revisión de medidas, cantidades, archivos y objetivo antes de producir."],
    ["timer", "Entregas responsables", "Plazos claros por WhatsApp y coordinación para retiro o envío a regiones."],
    ["shield-check", "Resultados profesionales", "Acabados pensados para que tu marca se vea prolija."],
    ["pen-tool", "Asesoría en diseño", "Correcciones y preparación de archivos cuando la idea necesita quedar lista."]
  ];

  return `<div class="value-grid">${values.map(([icon, title, text]) => renderFeatureCard({ icon, title, text })).join("")}</div>`;
}

function renderFaq(items) {
  return `
    <section class="section faq" aria-labelledby="faq-title">
      <div class="section-heading reveal">
        <p class="section-kicker">Preguntas frecuentes</p>
        <h2 id="faq-title">Respuestas rápidas para cotizar sin dudas.</h2>
      </div>
      <div class="faq-list reveal">
        ${items.map(([question, answer], index) => `
          <details ${index === 0 ? "open" : ""}>
            <summary>${question}</summary>
            <p>${answer}</p>
          </details>
        `).join("")}
      </div>
    </section>
  `;
}

function renderFinalCta(title, message) {
  return `
    <section class="cta-panel" aria-labelledby="final-cta-title">
      <div class="cta-copy reveal">
        <p class="section-kicker">Cotización directa</p>
        <h2 id="final-cta-title">${title}</h2>
        <p>Envíanos tu idea, cantidad y fecha objetivo. Te respondemos con una propuesta clara.</p>
        <a class="button button--primary" href="${encodeWhatsApp(message)}" target="_blank" rel="noopener">
          <i data-lucide="message-circle" aria-hidden="true"></i>
          Cotiza ahora
        </a>
      </div>
      <img class="cta-image reveal" src="assets/plotter.png" alt="Plotter TJL Graphics" loading="lazy" decoding="async">
    </section>
  `;
}

function renderQuoteForm() {
  return `
    <form class="quote-form reveal" id="quoteForm" novalidate>
      <label>Nombre completo<input type="text" name="name" autocomplete="name" placeholder="Tu nombre" required></label>
      <label>Teléfono / WhatsApp<input type="tel" name="phone" autocomplete="tel" placeholder="+56 9" required></label>
      <label>¿Qué necesitas?
        <select name="service" id="formService">
          <option>DTF</option>
          <option>Sublimación</option>
          <option>Vinilo textil</option>
          <option>Letreros / pendones</option>
          <option>Adhesivos troquelados</option>
          <option>Papelería corporativa</option>
          <option>Regalos corporativos</option>
          <option>Diseño & Web</option>
          <option>Otro servicio</option>
        </select>
      </label>
      <label>Medidas, cantidad e idea<textarea name="details" rows="5" placeholder="Ejemplo: 30 poleras, logo en pecho, entrega en Recoleta"></textarea></label>
      <label>Adjunta tu diseño<input type="file" name="file" accept=".png,.jpg,.jpeg,.pdf,.ai,.svg"></label>
      <button class="button button--primary" type="submit"><i data-lucide="send" aria-hidden="true"></i>Enviar cotización por WhatsApp</button>
      <p class="form-note">El archivo se adjunta manualmente dentro del chat de WhatsApp.</p>
    </form>
  `;
}

function renderCurrentPage() {
  const root = document.getElementById("page-root");
  if (!root) return;

  const page = document.body.dataset.page || "home";
  if (page === "home") renderHome();
  if (page === "services") renderServicesOverview();
  if (page === "service") renderServicePage(document.body.dataset.service);
  if (page === "design") renderDesignPage();
  if (page === "promotions") renderPromotionsPage();
  if (page === "contact") renderContactPage();
}

function initMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const navLinks = document.querySelectorAll(".site-nav a");
  const dropdowns = document.querySelectorAll(".nav-dropdown");

  dropdowns.forEach((dropdown) => {
    dropdown.addEventListener("toggle", () => {
      if (!dropdown.open) return;
      dropdowns.forEach((other) => {
        if (other !== dropdown && other.open) other.open = false;
      });
    });
  });

  document.addEventListener("click", (event) => {
    dropdowns.forEach((dropdown) => {
      if (dropdown.open && !dropdown.contains(event.target)) {
        dropdown.open = false;
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    dropdowns.forEach((dropdown) => { dropdown.open = false; });
  });

  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.innerHTML = isOpen ? '<i data-lucide="x" aria-hidden="true"></i>' : '<i data-lucide="menu" aria-hidden="true"></i>';
    if (!isOpen) dropdowns.forEach((dropdown) => { dropdown.open = false; });
    refreshIcons();
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
      refreshIcons();
    });
  });
}

function initScrollEffects() {
  const header = document.querySelector("[data-header]");
  const progress = document.querySelector(".scroll-progress");

  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progress) progress.style.width = `${pct}%`;
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
      const headerRect = header.getBoundingClientRect();
      const probeX = Math.min(window.innerWidth - 12, Math.max(12, window.innerWidth * 0.5));
      const probeY = Math.min(window.innerHeight - 1, Math.max(1, headerRect.bottom + 5));
      const surface = document.elementsFromPoint(probeX, probeY).find((element) => (
        !header.contains(element)
        && !element.closest(".floating-whatsapp")
        && !element.closest(".cursor-dot, .cursor-ring")
      ));
      const darkSurface = surface?.closest(".hero, .page-hero, .service-strip, .values, .process, .cta-panel, .site-footer");
      header.classList.toggle("is-on-light", !darkSurface);
    }
  }

  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count-to]");
  if (!counters.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    counters.forEach((el) => { el.textContent = el.dataset.countTo; });
    return;
  }

  function animate(el) {
    const target = parseInt(el.dataset.countTo, 10);
    if (Number.isNaN(target)) return;
    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = Math.round(eased * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach((el) => observer.observe(el));
}

function initFaqAccordion() {
  const detailsList = document.querySelectorAll(".faq-list details");
  if (!detailsList.length) return;

  const reduced = prefersReducedMotion();

  detailsList.forEach((details) => {
    const summary = details.querySelector("summary");
    const content = details.querySelector("p");
    if (!summary || !content) return;

    if (reduced || typeof details.animate !== "function") return;

    let animation = null;
    let isClosing = false;
    let isExpanding = false;

    function onFinish(open) {
      details.open = open;
      animation = null;
      isClosing = false;
      isExpanding = false;
      details.style.height = "";
      details.style.overflow = "";
    }

    function shrink() {
      isClosing = true;
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight}px`;
      details.style.overflow = "hidden";
      if (animation) animation.cancel();
      animation = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 320, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );
      animation.onfinish = () => onFinish(false);
      animation.oncancel = () => { isClosing = false; };
    }

    function expand() {
      details.style.overflow = "hidden";
      details.open = true;
      isExpanding = true;
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight + content.offsetHeight}px`;
      if (animation) animation.cancel();
      animation = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 320, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );
      animation.onfinish = () => onFinish(true);
      animation.oncancel = () => { isExpanding = false; };
    }

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      details.style.overflow = "hidden";
      if (isClosing || !details.open) {
        expand();
      } else if (isExpanding || details.open) {
        shrink();
      }
    });
  });
}

function initWhatsAppPulse() {
  const button = document.querySelector(".floating-whatsapp");
  if (!button || prefersReducedMotion()) return;

  let pulses = 0;
  const maxPulses = 3;

  function pulse() {
    if (pulses >= maxPulses || document.hidden) return;
    button.classList.add("is-pulsing");
    window.setTimeout(() => button.classList.remove("is-pulsing"), 1600);
    pulses += 1;
  }

  window.setTimeout(pulse, 2200);
  const interval = window.setInterval(() => {
    pulse();
    if (pulses >= maxPulses) window.clearInterval(interval);
  }, 7000);
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");

  if (prefersReducedMotion()) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  // Stagger by sibling group instead of global page order, so every
  // card grid / list starts its cascade at 0ms regardless of where it
  // sits in the document.
  const groupCounters = new Map();
  items.forEach((item) => {
    const group = item.parentElement || document.body;
    const position = groupCounters.get(group) || 0;
    groupCounters.set(group, position + 1);
    item.style.setProperty("--reveal-delay", `${Math.min(position, 6) * 65}ms`);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -4% 0px" });

  items.forEach((item) => observer.observe(item));
}

function initSectionPush() {
  if (prefersReducedMotion()) return;

  const root = document.getElementById("page-root");
  if (!root) return;

  // The home hero already has its own sticky/scroll-driven exit choreography
  // (see initHomeHeroScroll), so it's excluded here to avoid double transforms.
  const sections = Array.from(root.children).filter((el) => (
    el.tagName === "SECTION" && !el.classList.contains("home-hero-shell")
  ));

  if (sections.length < 2) return;

  sections.forEach((section) => section.classList.add("section-push"));

  let ticking = false;

  function update() {
    const vh = window.innerHeight;
    for (let i = 0; i < sections.length - 1; i += 1) {
      const next = sections[i + 1];
      const rect = next.getBoundingClientRect();
      const raw = 1 - rect.top / vh;
      const progress = Math.min(1, Math.max(0, raw));
      sections[i].style.setProperty("--push", progress.toFixed(3));
    }
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
}

function initTextMotion() {
  const headings = document.querySelectorAll(".hero h1, .page-hero h1");

  headings.forEach((heading) => {
    const text = heading.textContent.trim();
    if (!text) return;
    const fullHeight = Math.ceil(heading.getBoundingClientRect().height);

    if (prefersReducedMotion()) {
      heading.classList.add("typewriter", "is-complete");
      return;
    }

    heading.setAttribute("aria-label", text);
    heading.classList.add("typewriter");
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    const characters = [];

    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((node) => {
      const fragment = document.createDocumentFragment();
      const parts = node.nodeValue.match(/\S+\s*|\s+/g) || [];
      parts.forEach((part) => {
        const word = document.createElement("span");
        word.className = "typewriter__word";
        [...part].forEach((character) => {
          const span = document.createElement("span");
          span.className = "typewriter__char";
          span.setAttribute("aria-hidden", "true");
          span.textContent = character === " " ? "\u00a0" : character;
          characters.push(span);
          word.append(span);
        });
        fragment.append(word);
      });
      node.replaceWith(fragment);
    });

    heading.style.setProperty("--typewriter-min-height", `${fullHeight}px`);
    heading.classList.add("is-typing");

    const cursor = document.createElement("span");
    cursor.className = "typewriter__cursor";
    cursor.setAttribute("aria-hidden", "true");
    heading.append(cursor);

    let delay = heading.closest(".hero") ? 420 : 280;
    characters.forEach((character, index) => {
      window.setTimeout(() => {
        character.classList.add("is-typed");
        if (index === characters.length - 1) {
          heading.classList.add("is-complete");
        }
      }, delay);

      delay += /[.,:;!?]/.test(character.textContent) ? 125 : character.textContent === "\u00a0" ? 18 : 38;
    });
  });
}

function initPageTransitions() {
  requestAnimationFrame(() => document.body.classList.add("is-ready"));

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    const url = new URL(link.href, window.location.href);
    const isSameOrigin = url.origin === window.location.origin;
    const isHtmlPage = url.pathname.endsWith(".html") || url.pathname.endsWith("/");
    const isSameHash = url.pathname === window.location.pathname && url.hash;

    if (!isSameOrigin || !isHtmlPage || isSameHash) return;

    event.preventDefault();
    document.body.classList.add("is-leaving");

    window.setTimeout(() => {
      window.location.href = url.href;
    }, prefersReducedMotion() ? 0 : 260);
  });
}

function initHeroParallax() {
  if (prefersReducedMotion()) return;

  const panels = document.querySelectorAll(".hero-inner, .page-hero__inner");
  if (!panels.length) return;

  let ticking = false;

  function update() {
    panels.forEach((panel) => {
      const rect = panel.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      const distance = (clamped - 0.5) * 34;
      const stage = panel.querySelector("[data-hero-stage], [data-shirt-stage]");

      panel.style.setProperty("--parallax-y", `${distance}px`);
      panel.style.setProperty("--content-y", `${distance * -0.28}px`);
      if (stage) stage.style.setProperty("--stage-scroll-y", `${distance * 0.62}px`);
    });

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

function initHomeHeroScroll() {
  const shell = document.querySelector("[data-home-hero-shell]");
  const hero = shell?.querySelector("[data-home-hero]");
  if (!shell || !hero || prefersReducedMotion()) return;

  let ticking = false;

  function update() {
    const rect = shell.getBoundingClientRect();
    const travel = Math.max(1, shell.offsetHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, -rect.top / travel));
    const eased = progress * progress * (3 - 2 * progress);

    hero.style.setProperty("--hero-exit", eased.toFixed(4));
    hero.style.setProperty("--hero-exit-y", `${eased * -52}px`);
    hero.style.setProperty("--hero-exit-scale", (1 - eased * 0.035).toFixed(4));
    hero.style.setProperty("--hero-exit-blur", `${eased * 2.2}px`);
    hero.style.setProperty("--hero-copy-x", `${eased * -34}px`);
    hero.style.setProperty("--hero-copy-exit-y", `${eased * -62}px`);
    hero.style.setProperty("--hero-stage-x", `${eased * 46}px`);
    hero.style.setProperty("--hero-stage-exit-y", `${eased * 34}px`);
    hero.style.setProperty("--hero-stage-scale", (1 - eased * 0.055).toFixed(4));
    hero.style.setProperty("--hero-proof-y", `${eased * 48}px`);
    hero.style.setProperty("--hero-cue-opacity", Math.max(0, 1 - progress * 4).toFixed(4));
    ticking = false;
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

function initStudioParallax() {
  const studio = document.querySelector(".studio-showcase");
  const media = [...document.querySelectorAll(".studio-wall__item")];
  if (!studio || !media.length || prefersReducedMotion()) return;

  let ticking = false;

  function update() {
    const rect = studio.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    const centered = progress - 0.5;

    media.forEach((item, index) => {
      const distance = index === 0 ? 34 : 22 + index * 3;
      item.style.setProperty("--studio-media-y", `${centered * distance}px`);
    });

    ticking = false;
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

async function initShirt3D() {
  const viewers = [...document.querySelectorAll("[data-shirt-viewer]")];
  if (!viewers.length) return;

  const looks = [
    {
      name: "DTF full color",
      shortName: "DTF",
      color: "#111318",
      accent: "#00a8e8",
      secondary: "#e4007c",
      detail: "COLOR TOTAL",
      glowA: "rgba(0, 168, 232, 0.34)",
      glowB: "rgba(228, 0, 124, 0.22)"
    },
    {
      name: "Sublimación",
      shortName: "Sublimación",
      color: "#f2f4f7",
      accent: "#005ea8",
      secondary: "#17b26a",
      detail: "SUBLIMACIÓN",
      glowA: "rgba(0, 94, 168, 0.35)",
      glowB: "rgba(23, 178, 106, 0.2)"
    },
    {
      name: "Vinilo textil",
      shortName: "Vinilo",
      color: "#005ea8",
      accent: "#ffe100",
      secondary: "#e4007c",
      detail: "VINILO PRO",
      glowA: "rgba(255, 225, 0, 0.2)",
      glowB: "rgba(228, 0, 124, 0.27)"
    }
  ];

  let THREE;
  let GLTFLoader;

  try {
    [THREE, { GLTFLoader }] = await Promise.all([
      import("https://esm.sh/three@0.160.1"),
      import("https://esm.sh/three@0.160.1/examples/jsm/loaders/GLTFLoader.js")
    ]);
  } catch (error) {
    viewers.forEach((viewer) => viewer.classList.add("is-fallback"));
    console.warn("No fue posible iniciar la vista 3D.", error);
    return;
  }

  function createPrintTexture(look) {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 768;
    const context = canvas.getContext("2d");
    const gradient = context.createLinearGradient(120, 120, 650, 650);
    gradient.addColorStop(0, look.accent);
    gradient.addColorStop(0.52, look.secondary);
    gradient.addColorStop(1, "#ffe100");

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.save();
    context.translate(384, 350);
    context.rotate(-0.055);
    context.fillStyle = "rgba(8, 11, 16, 0.18)";
    context.fillRect(-270, -178, 540, 356);
    context.fillStyle = gradient;
    context.fillRect(-270, -190, 540, 22);
    context.fillRect(-270, 168, 540, 22);
    context.font = "900 210px Arial, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = look.color === "#f2f4f7" ? "#16191f" : "#ffffff";
    context.fillText("TJL", 0, -26);
    context.font = "800 46px Arial, sans-serif";
    context.fillStyle = gradient;
    context.fillText(look.detail, 0, 112);
    context.restore();

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    return texture;
  }

  function setupViewer(viewer) {
    const canvas = viewer.querySelector(".shirt-viewer__canvas");
    const canvasWrap = viewer.querySelector(".shirt-viewer__canvas-wrap");
    const name = viewer.querySelector("[data-shirt-look-name]");
    const nextName = viewer.querySelector("[data-shirt-next-name]");
    const counter = viewer.closest("[data-shirt-stage]")?.querySelector("[data-shirt-current]");
    const reducedMotion = prefersReducedMotion();
    const initialLook = Math.max(0, Math.min(looks.length - 1, Number(viewer.dataset.shirtInitial) || 0));
    const isCompact = viewer.dataset.shirtLayout === "compact";
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    const printTextures = looks.map(createPrintTexture);
    const clock = new THREE.Clock();
    const products = [];
    const slots = {
      active: { x: 0.02, y: 0.02, z: 0, scale: 1, opacity: 1, rx: -0.04, ry: -0.2, rz: 0.018 },
      next: { x: isCompact ? 0.78 : 0.84, y: -0.62, z: -0.72, scale: isCompact ? 0.21 : 0.23, opacity: 0.9, rx: -0.02, ry: -0.42, rz: -0.055 },
      previous: { x: isCompact ? -0.72 : -0.82, y: 0.68, z: -1.18, scale: 0.22, opacity: 0, rx: -0.04, ry: 0.34, rz: 0.08 }
    };

    let activeLook = initialLook;
    let autoTimer = null;
    let switchTimer = null;
    let dragging = false;
    let pointerX = 0;
    let pointerY = 0;
    let targetRotationX = -0.04;
    let targetRotationY = -0.2;
    let visible = true;

    // Give the home showcase more breathing room while keeping compact
    // service-page viewers close enough for product inspection.
    camera.position.set(0, 0.03, isCompact ? 3.15 : 4.65);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const hemisphere = new THREE.HemisphereLight(0xeef8ff, 0x11131a, 1.5);
    const keyLight = new THREE.SpotLight(0xffffff, 24, 10, Math.PI / 5, 0.72, 1.4);
    const cyanLight = new THREE.PointLight(0x00a8e8, 8, 7, 1.7);
    const magentaLight = new THREE.PointLight(0xe4007c, 7, 7, 1.7);
    const rimLight = new THREE.DirectionalLight(0xffe100, 1.6);

    keyLight.position.set(1.8, 2.8, 3.7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    cyanLight.position.set(-2.3, 0.4, 2.2);
    magentaLight.position.set(2.1, -0.4, 1.4);
    rimLight.position.set(-1.5, 1.8, -2);
    scene.add(hemisphere, keyLight, cyanLight, magentaLight, rimLight);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 4.8),
      new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.34 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.91, 0);
    floor.receiveShadow = true;
    scene.add(floor);

    function resize() {
      const width = Math.max(1, canvasWrap.clientWidth);
      const height = Math.max(1, canvasWrap.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    function getSlot(index, selected = activeLook) {
      const distance = (index - selected + looks.length) % looks.length;
      if (distance === 0) return "active";
      if (distance === 1) return "next";
      return "previous";
    }

    function moveToSlot(product, slotName, immediate = false) {
      const slot = slots[slotName];
      product.slot = slotName;
      product.target = { ...slot };
      product.group.renderOrder = slotName === "active" ? 3 : slotName === "next" ? 2 : 1;

      if (!immediate) return;
      product.x = slot.x;
      product.y = slot.y;
      product.z = slot.z;
      product.scale = slot.scale;
      product.opacity = slot.opacity;
      product.group.position.set(slot.x, slot.y, slot.z);
      product.group.scale.setScalar(slot.scale);
      product.group.rotation.set(slot.rx, slot.ry, slot.rz);
      product.materials.forEach((material) => {
        material.opacity = slot.opacity;
      });
    }

    function updateInterface() {
      const look = looks[activeLook];
      const followingLook = looks[(activeLook + 1) % looks.length];
      const hero = viewer.closest(".hero");
      viewer.dataset.activeLook = String(activeLook);
      if (hero) hero.dataset.shirtActive = String(activeLook);
      viewer.style.setProperty("--shirt-glow-a", look.glowA);
      viewer.style.setProperty("--shirt-glow-b", look.glowB);

      if (name) name.textContent = look.name;
      if (nextName) nextName.textContent = followingLook.shortName;
      if (counter) counter.textContent = String(activeLook + 1).padStart(2, "0");
    }

    function showLook(index, userInitiated = false) {
      const nextIndex = (index + looks.length) % looks.length;
      if (nextIndex === activeLook && products.length) return;

      const previousLook = activeLook;
      const direction = nextIndex === (previousLook + looks.length - 1) % looks.length ? -1 : 1;
      activeLook = nextIndex;

      if (products.length) {
        if (direction > 0 && !reducedMotion) {
          const enteringPreview = products[(activeLook + 1) % looks.length];
          const entry = {
            ...slots.next,
            x: slots.next.x + 0.32,
            y: slots.next.y - 0.14,
            scale: slots.next.scale * 0.54,
            opacity: 0
          };
          enteringPreview.target = entry;
          moveToSlot(enteringPreview, "next", true);
          enteringPreview.x = entry.x;
          enteringPreview.y = entry.y;
          enteringPreview.scale = entry.scale;
          enteringPreview.opacity = entry.opacity;
        }

        products.forEach((product) => {
          moveToSlot(product, getSlot(product.index), reducedMotion);
        });
      }

      targetRotationX = -0.04;
      targetRotationY = -0.2 + direction * (userInitiated ? 0.1 : 0.055);
      updateInterface();

      if (!reducedMotion) {
        viewer.classList.remove("is-switching");
        void viewer.offsetWidth;
        viewer.classList.add("is-switching");
        if (switchTimer) window.clearTimeout(switchTimer);
        switchTimer = window.setTimeout(() => viewer.classList.remove("is-switching"), 1250);
      }
    }

    function scheduleAutoAdvance(delay = 3800) {
      if (autoTimer) window.clearTimeout(autoTimer);
      autoTimer = window.setTimeout(() => {
        if (!dragging) showLook(activeLook + 1);
        scheduleAutoAdvance();
      }, delay);
    }

    canvasWrap.addEventListener("pointerdown", (event) => {
      dragging = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      canvasWrap.setPointerCapture(event.pointerId);
      viewer.classList.add("is-dragging");
    });

    canvasWrap.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const deltaX = event.clientX - pointerX;
      const deltaY = event.clientY - pointerY;
      pointerX = event.clientX;
      pointerY = event.clientY;
      targetRotationY += deltaX * 0.012;
      targetRotationX = Math.max(-0.32, Math.min(0.24, targetRotationX + deltaY * 0.006));
    });

    function endDrag(event) {
      if (!dragging) return;
      dragging = false;
      viewer.classList.remove("is-dragging");
      if (canvasWrap.hasPointerCapture(event.pointerId)) canvasWrap.releasePointerCapture(event.pointerId);
    }

    canvasWrap.addEventListener("pointerup", endDrag);
    canvasWrap.addEventListener("pointercancel", endDrag);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvasWrap);

    if ("IntersectionObserver" in window) {
      const visibilityObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      }, { threshold: 0.02 });
      visibilityObserver.observe(viewer);
    }

    const loader = new GLTFLoader();
    loader.load("assets/shirt-baked.glb", (gltf) => {
      const source = gltf.scene;
      const bounds = new THREE.Box3().setFromObject(source);
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      const scale = (isCompact ? 1.5 : 1.45) / Math.max(size.x, size.y);

      looks.forEach((look, index) => {
        const group = new THREE.Group();
        const normalized = new THREE.Group();
        const model = source.clone(true);
        const materials = [];
        let shirtMesh = null;

        model.traverse((object) => {
          if (!object.isMesh) return;
          object.castShadow = true;
          object.receiveShadow = true;
          shirtMesh ||= object;

          const sourceMaterials = Array.isArray(object.material) ? object.material : [object.material];
          const clonedMaterials = sourceMaterials.map((sourceMaterial) => {
            const material = sourceMaterial.clone();
            if (material.color) material.color.set(look.color);
            if ("metalness" in material) material.metalness = 0;
            if ("roughness" in material) material.roughness = 0.88;
            material.transparent = true;
            material.opacity = 1;
            materials.push(material);
            return material;
          });
          object.material = Array.isArray(object.material) ? clonedMaterials : clonedMaterials[0];
        });

        if (!shirtMesh) throw new Error("El modelo no contiene una malla visible.");

        const printMaterial = new THREE.MeshBasicMaterial({
          map: printTextures[index],
          transparent: true,
          alphaTest: 0.04,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -4,
          side: THREE.DoubleSide
        });
        const print = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.29), printMaterial);
        print.position.set(0, 0.045, 0.154);
        print.renderOrder = 5;
        shirtMesh.add(print);
        materials.push(printMaterial);

        model.position.copy(center).multiplyScalar(-1);
        normalized.scale.setScalar(scale);
        normalized.add(model);
        group.add(normalized);
        scene.add(group);

        const product = {
          index,
          group,
          materials,
          target: { ...slots.active },
          x: 0,
          y: 0,
          z: 0,
          scale: 1,
          opacity: 1
        };
        products.push(product);
        moveToSlot(product, getSlot(index), true);
      });

      viewer.classList.add("is-ready");
      resize();
      updateInterface();
      scheduleAutoAdvance(2000);
    }, undefined, (error) => {
      viewer.classList.add("is-fallback");
      console.warn("No fue posible cargar la polera 3D.", error);
    });

    function animate() {
      requestAnimationFrame(animate);
      if (!visible) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const damping = reducedMotion ? 1 : 1 - Math.exp(-delta * 4.25);

      if (!dragging && !reducedMotion) targetRotationY += delta * 0.055;

      products.forEach((product) => {
        const isActive = product.index === activeLook;
        const desiredRotationX = isActive ? targetRotationX : product.target.rx;
        const desiredRotationY = isActive ? targetRotationY : product.target.ry;
        const bob = !reducedMotion && product.slot !== "previous"
          ? Math.sin(elapsed * 1.3 + product.index * 0.8) * (isActive ? 0.035 : 0.012)
          : 0;

        product.x += (product.target.x - product.x) * damping;
        product.y += (product.target.y - product.y) * damping;
        product.z += (product.target.z - product.z) * damping;
        product.scale += (product.target.scale - product.scale) * damping;
        product.opacity += (product.target.opacity - product.opacity) * damping;
        product.group.position.set(product.x, product.y + bob, product.z);
        product.group.scale.setScalar(product.scale);
        product.group.rotation.x += (desiredRotationX - product.group.rotation.x) * damping;
        product.group.rotation.y += (desiredRotationY - product.group.rotation.y) * damping;
        product.group.rotation.z += (product.target.rz - product.group.rotation.z) * damping;
        product.group.visible = product.opacity > 0.008;
        product.materials.forEach((material) => {
          material.opacity = product.opacity;
        });
      });

      renderer.render(scene, camera);
    }

    resize();
    animate();
  }

  viewers.forEach(setupViewer);
}

function initHeroStageMotion() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll("[data-hero-stage]").forEach((stage) => {
    let frame = null;

    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        stage.style.setProperty("--stage-rotate-x", `${y * -4}deg`);
        stage.style.setProperty("--stage-rotate-y", `${x * 5}deg`);
        stage.style.setProperty("--stage-shift-x", `${x * 9}px`);
        stage.style.setProperty("--stage-shift-y", `${y * 7}px`);
      });
    });

    stage.addEventListener("pointerleave", () => {
      stage.style.setProperty("--stage-rotate-x", "0deg");
      stage.style.setProperty("--stage-rotate-y", "0deg");
      stage.style.setProperty("--stage-shift-x", "0px");
      stage.style.setProperty("--stage-shift-y", "0px");
    });
  });
}

function initTiltCards() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const cards = document.querySelectorAll(".service-card-link a, .studio-wall__item, .info-card, .value-card, .promo-card, .split-copy, .process-step, .quote-form");

  cards.forEach((card) => {
    card.classList.add("tilt-card");

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.setProperty("--tilt-x", `${x * 4.2}deg`);
      card.style.setProperty("--tilt-y", `${y * -3.4}deg`);
      card.style.setProperty("--shine-x", `${(x + 0.5) * 100}%`);
      card.style.setProperty("--shine-opacity", "1");
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--shine-opacity", "0");
    });
  });
}

function initMagneticTargets() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const targets = document.querySelectorAll(".button, .icon-button, .nav-toggle, .site-nav a, .service-strip a, .promo-card a, .breadcrumb");

  targets.forEach((target) => {
    target.classList.add("magnetic-target");

    target.addEventListener("pointermove", (event) => {
      const rect = target.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      target.style.setProperty("--magnet-x", `${x * 7}px`);
      target.style.setProperty("--magnet-y", `${y * 6}px`);
    });

    target.addEventListener("pointerleave", () => {
      target.style.setProperty("--magnet-x", "0px");
      target.style.setProperty("--magnet-y", "0px");
    });
  });
}

function initRipples() {
  if (prefersReducedMotion()) return;

  const targets = document.querySelectorAll(".button, .icon-button, .nav-toggle, .service-strip a, .promo-card a, .breadcrumb");

  targets.forEach((target) => {
    target.classList.add("has-ripple");

    target.addEventListener("pointerdown", (event) => {
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.7;
      const ripple = document.createElement("span");

      ripple.className = "ux-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

      target.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    });
  });
}

function initCustomCursor() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const dot = document.createElement("span");
  const ring = document.createElement("span");
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let ringX = x;
  let ringY = y;

  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  document.body.append(dot, ring);
  document.body.classList.add("has-custom-cursor");

  function render() {
    ringX += (x - ringX) * 0.18;
    ringY += (y - ringY) * 0.18;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(render);
  }

  document.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
  }, { passive: true });

  document.addEventListener("pointerover", (event) => {
    if (event.target.closest("a, button, summary, input, textarea, select, .tilt-card")) {
      document.body.classList.add("cursor-is-active");
    }
  });

  document.addEventListener("pointerout", (event) => {
    if (event.target.closest("a, button, summary, input, textarea, select, .tilt-card")) {
      document.body.classList.remove("cursor-is-active");
    }
  });

  document.addEventListener("pointerdown", () => document.body.classList.add("cursor-is-pressed"));
  document.addEventListener("pointerup", () => document.body.classList.remove("cursor-is-pressed"));

  render();
}

function initQuoteForm() {
  const form = document.getElementById("quoteForm");
  if (!form) return;

  const submitButton = form.querySelector("button[type='submit']");
  const originalLabel = submitButton ? submitButton.innerHTML : "";

  function fieldLabel(input) {
    return input.closest("label");
  }

  function showError(input, message) {
    const label = fieldLabel(input);
    if (!label) return;
    label.classList.add("has-error");
    let note = label.querySelector(".field-error");
    if (!note) {
      note = document.createElement("small");
      note.className = "field-error";
      label.appendChild(note);
    }
    note.textContent = message;
  }

  function clearError(input) {
    const label = fieldLabel(input);
    if (!label) return;
    label.classList.remove("has-error");
    const note = label.querySelector(".field-error");
    if (note) note.remove();
  }

  const requiredInputs = form.querySelectorAll("[required]");
  requiredInputs.forEach((input) => {
    input.addEventListener("input", () => clearError(input));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    requiredInputs.forEach((input) => {
      if (!input.value.trim()) {
        showError(input, "Este campo es obligatorio.");
        if (!firstInvalid) firstInvalid = input;
      } else {
        clearError(input);
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const file = data.get("file");
    const parts = [
      "Hola TJL Graphics, quiero cotizar.",
      `Nombre: ${data.get("name") || "No indicado"}`,
      `Teléfono: ${data.get("phone") || "No indicado"}`,
      `Servicio: ${data.get("service") || "No indicado"}`,
      `Detalle: ${data.get("details") || "No indicado"}`
    ];

    if (file && file.name) {
      parts.push(`Archivo: ${file.name}. Lo adjunto en el chat.`);
    }

    window.open(encodeWhatsApp(parts.join("\n")), "_blank", "noopener");

    if (submitButton) {
      submitButton.classList.add("is-success");
      submitButton.innerHTML = '<i data-lucide="check" aria-hidden="true"></i>Abierto en WhatsApp';
      refreshIcons();
      window.setTimeout(() => {
        submitButton.classList.remove("is-success");
        submitButton.innerHTML = originalLabel;
        refreshIcons();
      }, 2600);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  renderCurrentPage();
  initMenu();
  initScrollEffects();
  initTextMotion();
  initReveal();
  initSectionPush();
  initCounters();
  initFaqAccordion();
  initWhatsAppPulse();
  initHeroParallax();
  initHomeHeroScroll();
  initStudioParallax();
  initShirt3D();
  initHeroStageMotion();
  initTiltCards();
  initMagneticTargets();
  initRipples();
  initCustomCursor();
  initPageTransitions();
  initQuoteForm();
  refreshIcons();
});
// Configuración central del sitio. Edita aquí antes de publicar en el dominio definitivo.
export const site = {
  name: 'Deberling Castro Studio',
  url: 'https://deberling.webkomagency.com',
  temporal: true, // true = no indexar mientras vive en el subdominio temporal
  preview: false,  // true = muestra la franja de vista previa y las marcas de contenido provisional
  /** PENDIENTE: número de WhatsApp en formato 57XXXXXXXXXX. Con él, los botones abren el chat con el servicio ya escrito.
   *  Mientras tanto se usa el enlace corto de su bio, que no permite mensaje prellenado. */
  whatsapp: '',
  contactFallback: { label: 'WhatsApp', href: 'https://wa.me/message/QQL44FL2U3BTH1' },
  instagram: 'https://www.instagram.com/deberling_castro_studio/',
  threads: 'https://www.threads.net/@deberling_castro_studio',
  /** PENDIENTE: confirmar la zona que quiere mostrar (sus publicaciones dicen La Luz, Atlántico). */
  zona: 'Barranquilla',
};

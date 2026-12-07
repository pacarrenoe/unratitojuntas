export const whatsappNumber = '56972626938'
export const instagram = 'https://www.instagram.com/un.ratitojuntas/'
export const whatsappUrl = (activity) => {
  const message = activity ? '¡Hola! 🌸 Me interesa participar en el panorama «' + activity.title + '». ¿Me podrían enviar más información sobre las fechas, valores y cupos disponibles? ¡Muchas gracias!' : '¡Hola! 🌸 Me gustaría conocer más sobre Un ratito juntas y sus próximos panoramas.'
  return 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message)
}

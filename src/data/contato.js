export const contato = {
  email: 'brenoalmida2020@gmail.com',
  whatsapp: '5599991744596',
  linkedin: 'https://www.linkedin.com/in/breno-almeida-silva-lima-a0b936252/',
  github: 'https://github.com/brenoalmida2020-prog',
}

export const linkWhatsapp = (mensagem) =>
  `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`

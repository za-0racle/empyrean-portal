const storageBase = 'https://vqaedebcphbphxbvzvzu.supabase.co/storage/v1/object/public/email-graphics'

export const emailAssets = Object.freeze({
  header: `${storageBase}/email_header.png`,
  hero: `${storageBase}/email_hero.png`,
  services: `${storageBase}/Email_services.png`,
  footer: `${storageBase}/email_footer.png`,
  decorations: `${storageBase}/Email_decoration.png`,
})

export const emailIllustrations = Object.freeze({
  header: `${storageBase}/email_header_compact.png`,
  footer: `${storageBase}/email_footer_compact.png`,
  online: `${storageBase}/service_online_learning.png`,
  educators: `${storageBase}/service_educators.png`,
  academic: `${storageBase}/service_academic_support.png`,
  technology: `${storageBase}/service_technology.png`,
})

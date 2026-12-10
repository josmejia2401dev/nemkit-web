/**
 * Contacto único del portal.
 *
 * El correo vive en un solo lugar para que productos, planes y desarrollo a la
 * medida no se desincronicen.
 */
export const CONTACT_EMAIL = "nemkit.local@gmail.com";

export const contactMailto = (subject: string): string =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

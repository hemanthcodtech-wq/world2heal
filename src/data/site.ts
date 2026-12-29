export type Locale = "pt" | "en";

export const LOCALES: Locale[] = ["pt", "en"];
export const DEFAULT_LOCALE: Locale = "pt";

export const SITE_CONFIG = {
  brandName: "World2Heal",
  tagline: {
    pt: "A Sua Jornada de Saúde. O Nosso Compromisso.",
    en: "Your Health Journey. Our Commitment.",
  },
  // Configurable WhatsApp number — kept inactive until official number is confirmed by client
  whatsappNumber: "",
  whatsappConfigured: false,
  // Configurable form endpoint — kept inactive until secure submission service is connected
  formEndpoint: "",
  formConfigured: false,
  contactEmail: "info@world2heal.com",
  corridor: "Angola → India",
};

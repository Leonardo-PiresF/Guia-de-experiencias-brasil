/**
 * Configuração central de contato do site (a marca "Guia", não confundir
 * com o contato de cada experiência/parceiro individual, que fica em
 * src/data/experiences.json, campo "info").
 *
 * Troque os valores abaixo pelos reais. Usado na Navbar, no Footer e na
 * página de Parcerias.
 */

// Número do WhatsApp: só dígitos, com código do país (55) e DDD, sem espaços, traços ou parênteses.
const WHATSAPP_NUMBER = '557193198579';

export const SITE_CONFIG = {
  instagramUrl: 'https://www.instagram.com/guiadeexperienciasbr/',
  whatsappNumber: WHATSAPP_NUMBER,
  partnershipEmail: 'guiadeexperienciasbrasil@gmail.com',

  /** Gera um link do WhatsApp com mensagem pré-preenchida */
  getWhatsappUrl(message: string): string {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  },
};

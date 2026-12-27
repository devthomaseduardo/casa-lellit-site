// Single source for the salon's WhatsApp: every button goes through /agendar
export const PHONE = "5519998917724";
export const MAX_MESSAGE = 500;
export const DEFAULT_MESSAGE = "Olá! Vim pelo site da Casa L'Ellit e gostaria de agendar um horário.";

export const whatsappUrl = (text = DEFAULT_MESSAGE) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export const agendarPath = (text = DEFAULT_MESSAGE) => `/agendar?mensagem=${encodeURIComponent(text)}`;

// The message arrives in the URL, so anyone can change it: keep it plain and short
export const cleanMessage = (raw) => {
  const text = (raw || "").replace(/\p{Cc}/gu, " ").replace(/\s+/g, " ").trim();
  return text ? text.slice(0, MAX_MESSAGE) : DEFAULT_MESSAGE;
};

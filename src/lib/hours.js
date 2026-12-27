// Opening hours shared by the map card and the floating WhatsApp button
export const hours = {
  quarta: "09:00–20:00",
  quinta: "09:00–20:00",
  sexta: "09:00–20:00",
  sábado: "09:00–20:00",
  domingo: "Fechado",
  segunda: "Fechado",
  terça: "09:00–20:00",
};

export const isOpenNow = (now = new Date()) => {
  const day = now.toLocaleString("pt-BR", { weekday: "long" }).toLowerCase().replace("-feira", "");
  const hour = now.getHours();
  const minute = now.getMinutes();
  const dayHours = hours[day];

  if (!dayHours || dayHours === "Fechado") {
    return false;
  }

  const [open, close] = dayHours.split("–").map(h => h.trim());
  const [openHour, openMinute] = open.split(":").map(Number);
  const [closeHour, closeMinute] = close.split(":").map(Number);

  return (
    (hour > openHour || (hour === openHour && minute >= openMinute)) &&
    (hour < closeHour || (hour === closeHour && minute < closeMinute))
  );
};

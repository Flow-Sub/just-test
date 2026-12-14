const WHATSAPP_NUMBER = "923018069427";

export function navigateToWhatsApp(title: string, fields: Record<string, string>) {
  const message = [
    `Hello EmpowerX! ${title}`,
    "",
    ...Object.entries(fields).map(([label, value]) => `${label}: ${value.trim() || "Not provided"}`),
  ].join("\n");

  window.location.assign(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
}

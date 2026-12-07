const defaults = {
  serviceId: "service_qtqbv5j",
  templateId: "template_sq1gamw",
  publicKey: "Waiya8XK4ra9Uh58K",
};

export function getEmailConfiguration() {
  const serviceId = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId && !templateId && !publicKey) return defaults;
  if (!serviceId || !templateId || !publicKey)
    throw new Error("Provide all three EmailJS settings.");
  return { serviceId, templateId, publicKey };
}

export function whatsappEnquiry(message: string) {
  return `https://wa.me/918590128185?text=${encodeURIComponent(message)}`;
}

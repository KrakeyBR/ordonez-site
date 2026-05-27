import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl("Olá, gostaria de atendimento jurídico com a Ordonez.")}
      aria-label="Falar com a Ordonez pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-dark transition hover:-translate-y-1 hover:bg-brand-700"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

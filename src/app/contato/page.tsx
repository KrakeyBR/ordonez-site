import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig, whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Contato",
  description: "Entre em contato com a Ordonez Advocacia de Trânsito para orientação jurídica em questões de trânsito."
};

const documentList = [
  "Notificação recebida",
  "Auto de infração",
  "CNH do condutor",
  "Documento do veículo",
  "Informação sobre prazo indicado pelo órgão"
];

export default function ContatoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-radial text-white">
        <div className="brand-pattern absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Contato"
              title="Fale com a Ordonez"
              description="Envie sua mensagem e informe, se possível, qual documento recebeu, a data da notificação e o prazo indicado."
              dark
            />
            <div className="mt-8">
              <ButtonLink href={whatsappUrl("Olá, gostaria de atendimento jurídico em uma questão de trânsito.")} variant="dark">
                Chamar no WhatsApp
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">Documentos úteis</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {documentList.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Atendimento"
            title="Canais oficiais"
            description="Use os canais abaixo para entrar em contato com o escritório. Os dados podem ser ajustados no arquivo src/lib/site.ts."
          />

          <div className="rounded-[2rem] border border-brand-100 bg-brand-25 p-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 text-brand-500" />
                <div>
                  <p className="font-semibold text-brand-900">Telefone/WhatsApp</p>
                  <p className="mt-1 text-sm text-neutral-600">{siteConfig.phone}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 text-brand-500" />
                <div>
                  <p className="font-semibold text-brand-900">E-mail</p>
                  <p className="mt-1 text-sm text-neutral-600">{siteConfig.email}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Instagram className="mt-1 h-5 w-5 text-brand-500" />
                <div>
                  <p className="font-semibold text-brand-900">Instagram</p>
                  <a href={siteConfig.instagram} className="mt-1 block text-sm text-neutral-600 hover:text-brand-500">
                    Perfil oficial da Ordonez
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 text-brand-500" />
                <div>
                  <p className="font-semibold text-brand-900">Localização</p>
                  <p className="mt-1 text-sm text-neutral-600">{siteConfig.address}</p>
                  <p className="mt-1 text-sm text-neutral-600">{siteConfig.businessHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

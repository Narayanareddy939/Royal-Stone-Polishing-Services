import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../Ui/dialog";
import { Img } from "./Reveal";
import { WhatsAppIcon } from "./Socialicons";
import { openWhatsApp } from "../lib/whatsapp";

export default function ServiceDialog({ service, onClose }) {
  return (
    <Dialog open={!!service} onOpenChange={(o) => !o && onClose()}>
      <DialogContent data-lenis-prevent data-testid="service-dialog" className="max-h-[90svh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[24px] border-0 bg-[#F7F5F0] p-0 text-[#171918]">
        {service && (
          <>
            <Img name={service.image} alt={service.title} className="aspect-[16/9] w-full rounded-t-[24px] object-cover" sizes="(max-width: 768px) 100vw, 672px" />
            <div className="p-6 sm:p-8">
              <DialogTitle className="f-serif text-3xl font-normal sm:text-4xl">{service.title}</DialogTitle>
              <DialogDescription className="mt-3 text-base text-[#4A4843]">{service.desc}</DialogDescription>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4843]">{service.detail}</p>
              <p className="mt-4 text-sm text-[#4A4843]">Pricing depends on your floor area, stone type and condition. Send us the details on WhatsApp for a free estimate.</p>
              <button onClick={() => openWhatsApp(service.title)} data-testid="service-dialog-whatsapp-btn" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171918] px-7 py-4 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#7A6136] sm:w-auto">
                <WhatsAppIcon className="h-4 w-4" /> Enquire about {service.title}
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

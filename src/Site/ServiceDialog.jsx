import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../Ui/dialog";
import { Img } from "./Reveal";
import { WhatsAppIcon } from "./Socialicons";
import { openWhatsApp } from "../lib/whatsapp";

export default function ServiceDialog({ service, onClose }) {
  return (
    <Dialog open={!!service} onOpenChange={(o) => !o && onClose()}>
      <DialogContent data-lenis-prevent data-testid="service-dialog" className="max-h-[90svh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[24px] border-0 bg-[#F5F2EC] p-0 text-[#252925]">
        {service && (
          <>
            <Img name={service.image} alt={service.title} className="aspect-[16/9] w-full rounded-t-[24px] object-cover" sizes="(max-width: 768px) 100vw, 672px" />
            <div className="p-6 sm:p-8">
              <DialogTitle className="f-serif text-3xl font-normal sm:text-4xl">{service.title}</DialogTitle>
              <DialogDescription className="mt-3 text-base text-[#454943]">{service.desc}</DialogDescription>
              <p className="mt-4 text-sm leading-relaxed text-[#454943]">{service.detail}</p>
              <p className="mt-4 text-sm text-[#454943]">Pricing depends on your floor area, stone type and condition. Send us the details on WhatsApp for a free estimate.</p>
              <button onClick={() => openWhatsApp(service.title)} data-testid="service-dialog-whatsapp-btn" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A85D45] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#914B37] sm:w-auto">
                <WhatsAppIcon className="h-4 w-4" /> Enquire about {service.title}
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

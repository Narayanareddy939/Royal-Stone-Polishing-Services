import { Phone } from "lucide-react";
import { BUSINESS } from "../data/site";
import { GENERAL_MESSAGE, whatsappUrl } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Socialicons";

export default function MobileStickyBar() {
  return (
    <div
      data-testid="mobile-sticky-bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E9E4D8] bg-[#FAF9F4]/95 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          data-testid="sticky-call-btn"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#242729] px-4 text-xs font-semibold text-[#F7F5EF] shadow-sm"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {BUSINESS.phoneDisplay}
        </a>
        <a
          href={whatsappUrl(GENERAL_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="sticky-whatsapp-btn"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#9B8265] px-4 text-xs font-semibold text-[#FFFFFF] shadow-sm"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

import { MessageCircle, Phone, Send } from "lucide-react";
import { SCHOOL } from "@/data/school";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] grid grid-cols-3 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-2xl backdrop-blur-md sm:hidden">
      <a
        href={SCHOOL.phoneHref}
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold text-foreground"
      >
        <Phone className="h-4 w-4 text-maroon" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={SCHOOL.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 border-x border-border py-2.5 text-[11px] font-semibold text-foreground"
      >
        <MessageCircle className="h-4 w-4 text-maroon" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href="#contact"
        className="flex flex-col items-center justify-center gap-1 bg-maroon py-2.5 text-[11px] font-semibold text-white"
      >
        <Send className="h-4 w-4 text-[#F0C684]" aria-hidden="true" />
        <span>Enquire</span>
      </a>
    </div>
  );
}

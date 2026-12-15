import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/workshopData';

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-5 right-5 z-40 hidden flex-col gap-2 sm:flex"
      aria-label="Quick Contact Actions"
    >
      <a
        href={COMPANY_INFO.phoneHref}
        aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
        title={`Call ${COMPANY_INFO.phoneDisplay}`}
        className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-[#FFB000] text-[#14161A] shadow-lg hover:brightness-95 transition-transform hover:scale-105"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 transition-transform hover:scale-105"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        title="Back to top"
        className="flex h-10 w-10 items-center justify-center rounded-[5px] border border-[#F8F8F5]/20 bg-[#14161A] text-[#F8F8F5] shadow-md hover:border-[#FFB000] transition-transform hover:scale-105"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

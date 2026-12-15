import { useId, useState } from 'react';
import { Plus } from 'lucide-react';

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

interface FaqAccordionProps {
  items: AccordionEntry[];
  defaultOpenId?: string;
  theme?: 'dark' | 'light';
}

export function FaqAccordion({
  items,
  defaultOpenId,
  theme = 'dark',
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? items[0]?.id ?? null
  );
  const baseId = useId();
  const isDark = theme === 'dark';

  return (
    <div
      className={`divide-y rounded-[5px] border ${
        isDark
          ? 'divide-[#F8F8F5]/12 border-[#F8F8F5]/14 bg-[#14161A]'
          : 'divide-[#14161A]/12 border-[#14161A]/14 bg-[#F8F8F5]'
      }`}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-panel-${item.id}`;
        const triggerId = `${baseId}-trigger-${item.id}`;

        return (
          <div
            key={item.id}
            className={`border-l-2 px-5 transition-colors duration-300 sm:px-6 ${
              isOpen
                ? 'border-l-[#FFB000]'
                : 'border-l-transparent'
            }`}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={`flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold transition-colors duration-300 sm:text-lg ${
                  isDark
                    ? isOpen
                      ? 'text-[#FFB000]'
                      : 'text-[#F8F8F5] hover:text-[#FFB000]'
                    : isOpen
                      ? 'text-[#B86A00]'
                      : 'text-[#14161A] hover:text-[#B86A00]'
                }`}
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen
                      ? 'rotate-45 bg-[#FFB000] text-[#14161A]'
                      : isDark
                        ? 'rotate-0 border border-[#F8F8F5]/20 text-[#F8F8F5]'
                        : 'rotate-0 border border-[#14161A]/20 text-[#14161A]'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pb-5 text-sm leading-relaxed transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-[15px] ${
                    isOpen ? 'translate-y-0' : 'translate-y-2'
                  } ${isDark ? 'text-[#F8F8F5]/70' : 'text-[#14161A]/75'}`}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const DEFAULT_WORKSHOP_ITEMS = [
  'Custom Gates & Fencing',
  'Steel Roof Trusses & Canopies',
  'SS 304 Railings & Balustrades',
  'Spiral & Straight Staircases',
  'CNC Laser-Cut Gate Panels',
  'Custom Metal Furniture',
  'Collapsible Shutters & Grills',
  'Structural Steel Welding',
] as const;

interface WorkshopMarqueeProps {
  items?: readonly string[];
}

export function WorkshopMarquee({
  items = DEFAULT_WORKSHOP_ITEMS,
}: WorkshopMarqueeProps) {
  return (
    <div className="mw-marquee-wrap mt-10 overflow-hidden border-t border-[#F8F8F5]/14 pt-6 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div className="mw-marquee-track items-center gap-8 font-mono text-xs uppercase tracking-[0.12em]">
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-8 whitespace-nowrap"
          >
            <span className="text-[#F8F8F5]/85">{item}</span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#FFB000]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

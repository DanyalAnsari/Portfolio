import { techRows } from "@/data/skills";

function MarqueeRow({
  items,
  direction = "ltr",
  speed = 36,
}: {
  items: readonly string[];
  direction?: "ltr" | "rtl";
  speed?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="marquee-root overflow-hidden">
      <div
        className={`flex whitespace-nowrap ${
          direction === "ltr" ? "marquee-ltr" : "marquee-rtl"
        }`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mono tx-ghost hover:tx-signature mx-5 inline-flex cursor-default items-center gap-5 text-[12px] transition-colors duration-500 select-none"
          >
            {item}
            <span className="tx-ghost opacity-40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="sec-dk border-lo space-y-4 overflow-hidden border-y py-6">
      <MarqueeRow items={techRows.row1} direction="ltr" speed={40} />
      <MarqueeRow items={techRows.row2} direction="rtl" speed={34} />
    </div>
  );
}

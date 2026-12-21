import { processSteps } from "@/data/geo";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";

export function ProcessTimeline() {
  return (
    <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {/* 连接线 */}
      <span
        className="pointer-events-none absolute left-0 top-6 hidden h-px w-full bg-ink-line lg:block"
        aria-hidden="true"
      />
      {processSteps.map((s, i) => (
        <Reveal as="li" key={s.step} delay={i * 70} className="relative">
          <div className="flex items-center gap-3">
            <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink bg-paper-card font-latin text-lg text-lacquer shadow-lift">
              {String(s.step).padStart(2, "0")}
            </span>
            <span className="flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.12em] text-ink-mute">
              <Icon name="clock" width={12} height={12} />
              {s.duration}
            </span>
          </div>
          <h3 className="mt-4 font-display text-[1.0625rem] font-bold">{s.title}</h3>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">{s.desc}</p>
        </Reveal>
      ))}
    </ol>
  );
}

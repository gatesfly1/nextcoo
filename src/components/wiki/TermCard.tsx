import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { Term } from "@/content/terms/types";

/** 词条卡片：索引页与相关词条区共用 */
export function TermCard({ term, index = 0 }: { term: Term; index?: number }) {
  return (
    <Link
      href={`/wiki/${term.slug}`}
      className="group flex h-full flex-col rounded-lg border border-ink-line bg-paper-card p-6 transition-all hover:border-lacquer/45 hover:shadow-[0_10px_24px_-18px_rgba(25,20,16,0.45)]"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="tag border-lacquer/40 bg-lacquer/10 text-lacquer">{term.type}</span>
        <span className="font-latin text-xs text-ink-mute/70">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-4 font-display text-[1.0625rem] font-bold transition-colors group-hover:text-lacquer">
        {term.title}
      </h3>

      <p className="mt-2.5 flex-1 text-[0.8125rem] leading-relaxed text-ink-soft">
        {term.summary.length > 88 ? `${term.summary.slice(0, 88)}…` : term.summary}
      </p>

      {term.aliases.length > 0 && (
        <p className="mt-3 text-[0.72rem] text-ink-mute">又称 {term.aliases.slice(0, 3).join(" / ")}</p>
      )}

      <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] text-lacquer">
        查看词条
        <Icon name="arrow-right" width={14} height={14} />
      </span>
    </Link>
  );
}

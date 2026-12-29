import Link from "next/link";
import { factEntries, type FactId } from "@/content/facts";
import { sources, type SourceId } from "@/content/sources";

/** 出处标注：谁给出的、什么性质、什么时候核对的、在哪能查 */
export function SourceMeta({
  sourceId,
  className = "",
}: {
  sourceId: SourceId;
  className?: string;
}) {
  const source = sources[sourceId];
  if (!source) return null;

  return (
    <span className={`mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.75rem] text-ink-mute ${className}`}>
      <span>
        出处：{source.publisher}（{source.type}）
      </span>
      <span className="text-ink-line">·</span>
      <span>核验于 {source.retrievedAt}</span>
      {source.url && (
        <>
          <span className="text-ink-line">·</span>
          {source.url.startsWith("/") ? (
            <Link
              href={source.url}
              className="underline decoration-ink-line underline-offset-2 transition-colors hover:text-lacquer"
            >
              查看来源
            </Link>
          ) : (
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-ink-line underline-offset-2 transition-colors hover:text-lacquer"
            >
              查看来源
            </a>
          )}
        </>
      )}
    </span>
  );
}

/**
 * 事实表：带出处与核验日期的事实清单。
 * 值统一来自 @/content/facts，页面只负责排版。
 */
export function FactList({
  ids,
  className = "",
}: {
  ids: readonly FactId[];
  className?: string;
}) {
  const rows = factEntries(ids);

  return (
    <dl className={className}>
      {rows.map((f) => (
        <div key={f.id} className="border-b border-ink-line py-4 last:border-b-0">
          <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-ink-mute">{f.label}</dt>
          <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">
            {f.value}
            <SourceMeta sourceId={f.sourceId} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

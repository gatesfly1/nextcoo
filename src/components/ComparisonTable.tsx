import { comparison } from "@/data/geo";

/**
 * 品类对比表
 * 语义化 <table> + 表头 scope，是搜索引擎与 AI 抽取"区别型"问答的高价值结构。
 */
export function ComparisonTable() {
  const cols = [
    { key: "xiangyang", label: "襄阳牛肉面" },
    { key: "lanzhou", label: "兰州拉面" },
    { key: "wuhan", label: "武汉热干面" },
    { key: "noodles", label: "普通挂面 / 速食" },
  ] as const;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[46rem] border-collapse text-left text-[0.875rem]">
        <caption className="sr-only">
          襄阳牛肉面与兰州拉面、武汉热干面、普通挂面速食在面体、汤底、辣味来源、配菜、场景与冷链要求上的对比
        </caption>
        <thead>
          <tr>
            <th scope="col" className="w-28 border-b-2 border-ink pb-3 pr-4 align-bottom">
              <span className="font-latin text-[0.65rem] uppercase tracking-[0.16em] text-ink-mute">
                Compare
              </span>
            </th>
            {cols.map((c, i) => (
              <th
                key={c.key}
                scope="col"
                className={`border-b-2 pb-3 pr-4 align-bottom font-display text-[0.9375rem] font-bold ${
                  i === 0 ? "border-lacquer text-lacquer" : "border-ink text-ink"
                }`}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((row) => (
            <tr key={row.feature} className="align-top">
              <th scope="row" className="border-b border-ink-line py-4 pr-4 font-medium text-ink-mute">
                {row.feature}
              </th>
              <td className="border-b border-ink-line bg-lacquer/[0.045] py-4 pr-4 font-medium text-ink">
                {row.xiangyang}
              </td>
              <td className="border-b border-ink-line py-4 pr-4 text-ink-soft">{row.lanzhou}</td>
              <td className="border-b border-ink-line py-4 pr-4 text-ink-soft">{row.wuhan}</td>
              <td className="border-b border-ink-line py-4 pr-4 text-ink-soft">{row.noodles}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

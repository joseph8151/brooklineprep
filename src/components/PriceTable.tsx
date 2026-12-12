import { formatWon, type PriceTable as PriceTableType } from "@/config/site";

export default function PriceTable({ table, headingLevel = "h3" }: { table: PriceTableType; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div>
      <H className="font-serif text-xl font-bold text-navy">
        <span className="font-display text-gold-dark">{table.title}</span>
        <span className="ml-2 text-base font-semibold text-ink">{table.subtitle}</span>
      </H>
      <div className="mt-4 overflow-x-auto rounded-[6px] border border-gold/30 bg-white">
        <table className="data-table min-w-[520px]">
          <caption className="sr-only">
            {table.title} {table.subtitle} 수업료 (1시간 기준, 단위: 원)
          </caption>
          <thead>
            <tr>
              <th scope="col">수업 방식</th>
              <th scope="col" className="text-right">Standard</th>
              <th scope="col" className="text-right">Senior</th>
              <th scope="col" className="text-right">Master</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.mode}>
                <th scope="row" className="font-medium whitespace-nowrap text-navy">{row.mode}</th>
                <td className="text-right tabular-nums">{formatWon(row.standard)}</td>
                <td className="text-right tabular-nums">{formatWon(row.senior)}</td>
                <td className="text-right tabular-nums">{formatWon(row.master)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-right text-xs text-muted">단위: 원 · 1시간(60분) 기준</p>
    </div>
  );
}

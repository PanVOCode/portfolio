import Link from "next/link";
import { portfolioCases } from "@/data/cases";

export default function CasesPage() {
  return (
    <main className="site">
      <section className="casesV2">
        <div className="blockHead">
          <p>All Cases</p>
          <Link href="/">На главную</Link>
        </div>
        <div className="featuredCases">
          {portfolioCases.map((item) => (
            <article key={item.id} className="featuredCases__card">
              <p className="featuredCases__title">{item.title}</p>
              <p className="featuredCases__summary">{item.summary}</p>
              <div className="featuredCases__meta">
                <span>{item.result}</span>
                <span>{item.timeline}</span>
              </div>
              <Link href={item.href}>Открыть кейс</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

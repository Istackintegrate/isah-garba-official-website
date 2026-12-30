import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata = { title: "Visitors · Istack admin", robots: { index: false, follow: false } };

const RANGES = { today: ["Today", 1], "7d": ["7 days", 7], "30d": ["30 days", 30], all: ["All time", 0] };
const names = new Intl.DisplayNames(["en"], { type: "region" });
const flag = (cc) => (cc && cc.length === 2 ? String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 127397 + c.charCodeAt(0))) : "🌐");
const countryName = (cc) => {
  if (!cc) return "Unknown";
  try { return names.of(cc) || cc; } catch { return cc; }
};
const lagosDay = (d) => new Date(d).toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
const ago = (d) => {
  const m = Math.max(1, Math.round((Date.now() - new Date(d).getTime()) / 60000));
  if (m < 60) return `${m}m ago`;
  if (m < 1440) return `${Math.round(m / 60)}h ago`;
  return `${Math.round(m / 1440)}d ago`;
};
const top = (rows, key, n) => {
  const map = new Map();
  rows.forEach((r) => { const k = key(r); if (k) map.set(k, (map.get(k) || 0) + 1); });
  return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
};

export default async function VisitorsPage({ searchParams }) {
  const prisma = getPrisma();
  const params = await searchParams;
  const range = RANGES[params?.range] ? params.range : "7d";
  const site = ["istack", "gasrefil"].includes(params?.site) ? params.site : "";
  const link = (r, s) => `/admin/visitors?range=${r}${s ? `&site=${s}` : ""}`;

  if (!prisma) return <main className="admin container"><h1>Visitors</h1><p className="muted">No database connected.</p></main>;

  const days = RANGES[range][1];
  const since = days === 1 ? new Date(lagosDay(new Date()) + "T00:00:00+01:00") : days ? new Date(Date.now() - days * 864e5) : undefined;
  const where = { ...(since ? { createdAt: { gte: since } } : {}), ...(site ? { site } : {}) };
  const rows = await prisma.visit
    .findMany({ where, orderBy: { createdAt: "desc" }, take: 8000, select: { site: true, path: true, country: true, city: true, device: true, referrer: true, visitor: true, createdAt: true } })
    .catch(() => []);

  const uniques = new Set(rows.map((r) => r.visitor)).size;
  const countries = top(rows, (r) => r.country, 12);
  const countryCount = new Set(rows.map((r) => r.country).filter(Boolean)).size;
  const ng = rows.filter((r) => r.country === "NG").length;
  const maxC = countries[0]?.[1] || 1;
  const pages = top(rows, (r) => r.path, 8);
  const cities = top(rows.filter((r) => r.country === "NG"), (r) => r.city, 8);
  const refs = top(rows, (r) => r.referrer, 6);
  const mobile = rows.filter((r) => r.device === "mobile").length;
  const gas = rows.filter((r) => r.site === "gasrefil").length;

  const series = [];
  const span = Math.min(days || 30, 30);
  for (let i = span - 1; i >= 0; i--) series.push(lagosDay(Date.now() - i * 864e5));
  const perDay = Object.fromEntries(series.map((d) => [d, 0]));
  rows.forEach((r) => { const d = lagosDay(r.createdAt); if (d in perDay) perDay[d]++; });
  const maxD = Math.max(1, ...Object.values(perDay));

  return (
    <main className="admin container vis">
      <div className="admin-head">
        <h1><span className="accent mono">~/</span>visitors</h1>
        <nav className="admin-tabs mono">
          <a href="/admin">← inbox</a>
          {Object.entries(RANGES).map(([k, [label]]) => (
            <a key={k} href={link(k, site)} className={range === k ? "active" : ""}>{label}</a>
          ))}
        </nav>
      </div>

      <div className="vis-sites">
        <a href={link(range, "")} className={!site ? "on" : ""}>Both sites</a>
        <a href={link(range, "istack")} className={site === "istack" ? "on" : ""}>Istack</a>
        <a href={link(range, "gasrefil")} className={site === "gasrefil" ? "on g" : "g"}>GasRefil</a>
      </div>

      <section className="vis-stats">
        <div><p>Page views</p><strong>{rows.length}</strong><small>{gas} on GasRefil</small></div>
        <div><p>Unique visitors</p><strong>{uniques}</strong><small>counted per day</small></div>
        <div><p>Countries</p><strong>{countryCount}</strong><small>{countries[0] ? `${flag(countries[0][0])} ${countryName(countries[0][0])} leads` : "none yet"}</small></div>
        <div><p>From Nigeria</p><strong>{rows.length ? Math.round((ng / rows.length) * 100) : 0}%</strong><small>{mobile ? `${Math.round((mobile / rows.length) * 100)}% on phones` : "no data yet"}</small></div>
      </section>

      {rows.length === 0 ? (
        <p className="vis-empty">No visits recorded for this period yet. Visits are counted from the moment this feature went live, and your own admin pages are never counted.</p>
      ) : (
        <>
          <section className="vis-card">
            <h2>Where visitors are</h2>
            <ul className="vis-bars">
              {countries.map(([cc, n]) => (
                <li key={cc}>
                  <span className="vis-flag">{flag(cc)}</span>
                  <span className="vis-name">{countryName(cc)}</span>
                  <span className="vis-track"><i style={{ width: `${Math.max(4, (n / maxC) * 100)}%` }} /></span>
                  <span className="vis-n">{n}<small>{Math.round((n / rows.length) * 100)}%</small></span>
                </li>
              ))}
            </ul>
          </section>

          <section className="vis-card">
            <h2>Visits per day</h2>
            <div className="vis-chart" role="img" aria-label="Visits per day">
              {series.map((d) => (
                <div key={d} className="vis-col" title={`${d}: ${perDay[d]}`}>
                  <i style={{ height: `${Math.max(3, (perDay[d] / maxD) * 100)}%` }} />
                </div>
              ))}
            </div>
            <div className="vis-axis"><span>{series[0].slice(5)}</span><span>{series[series.length - 1].slice(5)}</span></div>
          </section>

          <div className="vis-two">
            <section className="vis-card">
              <h2>Top pages</h2>
              <ul className="vis-list">{pages.map(([p, n]) => <li key={p}><span>{p}</span><b>{n}</b></li>)}</ul>
            </section>
            <section className="vis-card">
              <h2>Nigerian cities</h2>
              <ul className="vis-list">{cities.length ? cities.map(([c, n]) => <li key={c}><span>{c}</span><b>{n}</b></li>) : <li><span className="muted">No city data yet</span></li>}</ul>
              {refs.length > 0 && (<><h2 className="vis-h2b">Came from</h2><ul className="vis-list">{refs.map(([r, n]) => <li key={r}><span>{r}</span><b>{n}</b></li>)}</ul></>)}
            </section>
          </div>

          <section className="vis-card">
            <h2>Latest visits</h2>
            <ul className="vis-recent">
              {rows.slice(0, 25).map((r, i) => (
                <li key={i}>
                  <span className="vis-flag">{flag(r.country)}</span>
                  <span className="vis-who">{countryName(r.country)}{r.city ? <small>{r.city}</small> : null}</span>
                  <span className="vis-path">{r.path}</span>
                  <span className={`vis-tag ${r.site === "gasrefil" ? "g" : ""}`}>{r.site === "gasrefil" ? "GasRefil" : "Istack"}</span>
                  <span className="vis-when">{ago(r.createdAt)}</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}

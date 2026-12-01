import { Footer, Header } from '@/components/Chrome';
import { copyFor, type Lang } from '@/content/copy';

// A long policy page. Two today, both linked from Play Console:
//  · privacy      — App content › Privacy policy. Retention numbers come from
//                   backend/src/workers/jobs/retention.ts and the event log /
//                   analytics jobs, deletion from deleteAccount.
//  · childSafety  — Child safety standards (required for social apps). States
//                   only what the app and the review queue actually do.
// Every statement is true of the code as of the page's "updated" date. Change
// the code, change the page — and the date.
export function PolicyPage({
  lang,
  doc,
  path,
}: {
  lang: Lang;
  doc: 'privacy' | 'childSafety';
  path: string;
}) {
  const c = copyFor(lang);
  const p = c[doc];
  return (
    <div lang={lang} className={`lang-${lang}`}>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <Header copy={c} lang={lang} path={path} tone="light" sections={false} />

      <main id="main" className="doc">
        <div className="wrap">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1>{p.title}</h1>
          <p className="lede">{p.lede}</p>
          <p className="updated">{p.updated}</p>

          {p.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              {s.body?.map((para, i) => <p key={i}>{para}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </main>

      <Footer copy={c} lang={lang} />
    </div>
  );
}

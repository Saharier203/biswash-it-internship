import { useState, type ReactNode } from "react";
import {
  Badge,
  Btn,
  card,
  CTA,
  Empty,
  Head,
  Icon,
  input,
  Nav,
  Progress,
  Search,
  bn,
} from "./ui";
import {
  bookCategories,
  books,
  demoOwnedBooks,
  type Book,
  type BookTheme,
} from "./bookData";
import { subjects } from "./data";

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-9 lg:px-12";
const section = "py-12 sm:py-[70px]";

const coverThemes: Record<BookTheme, { from: string; to: string; accent: string }> = {
  bangla: { from: "#6B1F3B", to: "#350C1E", accent: "#F3B6C8" },
  english: { from: "#0B3B3A", to: "#06211F", accent: "#7FE3D4" },
  math: { from: "#1E2A6B", to: "#0A1033", accent: "#A9B6FF" },
  physics: { from: "#241A5E", to: "#0C0826", accent: "#C4B8FF" },
  chemistry: { from: "#0C4032", to: "#04201A", accent: "#86EFC0" },
  biology: { from: "#1B3A1B", to: "#0A1C0A", accent: "#B7E8A1" },
  ict: { from: "#122A5E", to: "#08152E", accent: "#8EC5FF" },
  science: { from: "#2E3316", to: "#14170A", accent: "#D7E8A0" },
};

function CoverArt({ theme, accent }: { theme: BookTheme; accent: string }): ReactNode {
  const line = {
    stroke: accent,
    strokeOpacity: 0.55,
    fill: "none",
    strokeWidth: 1.1,
    vectorEffect: "non-scaling-stroke" as const,
  };
  let art: ReactNode;
  switch (theme) {
    case "bangla":
      art = (
        <g {...line}>
          <path d="M-8 142C34 112 74 168 148 122" />
          <path d="M-8 158C38 128 82 184 150 138" strokeOpacity={0.3} />
          <circle cx="104" cy="52" r="24" strokeOpacity={0.35} />
          <circle cx="104" cy="52" r="39" strokeOpacity={0.2} />
        </g>
      );
      break;
    case "english":
      art = (
        <g {...line}>
          <path d="M18 18V172M52 18V172M86 18V172M120 18V172" strokeOpacity={0.16} />
          <path d="M0 46H140M0 86H140M0 126H140" strokeOpacity={0.16} />
          <circle cx="96" cy="54" r="30" strokeOpacity={0.4} />
          <path d="M74 54H118M96 32V76" strokeOpacity={0.3} />
        </g>
      );
      break;
    case "math":
      art = (
        <g {...line}>
          <path d="M0 46H140M0 86H140M0 126H140" strokeOpacity={0.14} />
          <path d="M34 0V190M76 0V190M118 0V190" strokeOpacity={0.14} />
          <path d="M-4 128C34 128 38 52 78 52S118 96 146 96" strokeOpacity={0.55} />
          <circle cx="78" cy="52" r="3.5" fill={accent} stroke="none" />
          <path d="M70 130L86 130L78 142Z" strokeOpacity={0.4} />
        </g>
      );
      break;
    case "physics":
      art = (
        <g {...line}>
          <ellipse cx="70" cy="84" rx="52" ry="20" />
          <ellipse cx="70" cy="84" rx="52" ry="20" transform="rotate(60 70 84)" strokeOpacity={0.4} />
          <ellipse cx="70" cy="84" rx="52" ry="20" transform="rotate(120 70 84)" strokeOpacity={0.28} />
          <circle cx="70" cy="84" r="6" fill={accent} stroke="none" />
          <circle cx="122" cy="84" r="2.6" fill={accent} stroke="none" />
        </g>
      );
      break;
    case "chemistry":
      art = (
        <g {...line}>
          <path d="M40 58L70 41L100 58V92L70 109L40 92Z" />
          <path d="M70 41L70 7M100 58L134 41M100 92L134 109M70 109V143M40 92L6 109M40 58L6 41" strokeOpacity={0.22} />
          <circle cx="70" cy="75" r="7" strokeOpacity={0.5} />
        </g>
      );
      break;
    case "biology":
      art = (
        <g {...line}>
          <circle cx="52" cy="66" r="28" />
          <circle cx="90" cy="76" r="34" strokeOpacity={0.32} />
          <circle cx="68" cy="112" r="22" strokeOpacity={0.22} />
          <path d="M70 150C70 118 92 96 126 92C124 126 102 148 70 150Z" strokeOpacity={0.42} />
          <path d="M70 150C84 130 100 114 118 102" strokeOpacity={0.24} />
        </g>
      );
      break;
    case "ict":
      art = (
        <g {...line}>
          <path d="M-4 52H34L52 34H92L110 52H146" />
          <path d="M-4 96H26L46 116H104L122 96H146" strokeOpacity={0.28} />
          <rect x="34" y="44" width="18" height="16" rx="2" fill={accent} fillOpacity={0.16} />
          <rect x="92" y="108" width="18" height="16" rx="2" fill={accent} fillOpacity={0.12} strokeOpacity={0.4} />
          <circle cx="68" cy="52" r="2.6" fill={accent} stroke="none" />
          <circle cx="110" cy="96" r="2.6" fill={accent} stroke="none" />
        </g>
      );
      break;
    default:
      art = (
        <g {...line}>
          <ellipse cx="70" cy="86" rx="50" ry="19" />
          <ellipse cx="70" cy="86" rx="50" ry="19" transform="rotate(65 70 86)" strokeOpacity={0.34} />
          <circle cx="70" cy="86" r="5" fill={accent} stroke="none" />
          <circle cx="120" cy="86" r="2.4" fill={accent} stroke="none" />
          <circle cx="46" cy="46" r="2" fill={accent} stroke="none" />
        </g>
      );
  }
  return (
    <svg
      viewBox="0 0 140 190"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {art}
    </svg>
  );
}

export function BookCover({
  book,
  compact = false,
  className = "",
}: {
  book: Book;
  compact?: boolean;
  className?: string;
}) {
  const t = coverThemes[book.theme];
  return (
    <div
      role="img"
      aria-label={`${book.title} — নমুনা বইয়ের প্রচ্ছদ`}
      className={`relative isolate aspect-[3/4] w-full overflow-hidden rounded-[14px] shadow-[0_16px_40px_-18px_rgba(0,0,0,0.8)] ${className}`}
      style={{ background: `linear-gradient(155deg, ${t.from}, ${t.to})` }}
    >
      <CoverArt theme={book.theme} accent={t.accent} />
      <div className="absolute inset-y-0 left-0 w-[6px] bg-black/25" aria-hidden="true" />
      <div className={`relative flex h-full flex-col ${compact ? "p-2.5" : "p-4"}`}>
        <div
          className={`flex items-center justify-between font-semibold tracking-[0.16em] uppercase ${compact ? "text-[7px]" : "text-[9px]"}`}
          style={{ color: t.accent }}
        >
          <span>প্রস্তুতি</span>
          <span>{book.category}</span>
        </div>
        <div className="mt-auto">
          <div
            className={`${compact ? "text-2xl" : "text-[46px]"} leading-none font-bold`}
            style={{ color: t.accent }}
          >
            {book.symbol}
          </div>
          <h3
            className={`mt-2 leading-snug font-bold text-white ${compact ? "text-[10px]" : "text-[16px]"}`}
          >
            {book.title}
          </h3>
          {!compact && (
            <p className="mt-1 text-[11px] text-white/70">
              {book.subject} · {book.className}
            </p>
          )}
        </div>
        {!compact && (
          <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2 text-[8px] tracking-wide text-white/60">
            <span>PROSTUTI LIBRARY</span>
            <span>{book.className}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function BookCard({ book, notify }: { book: Book; notify?: (s: string) => void }) {
  return (
    <article className={`${card} flex flex-col overflow-hidden !p-0`}>
      <div className="p-3 pb-0">
        <BookCover book={book} />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={1}>{book.subject}</Badge>
          <span className="text-xs text-muted">{book.className}</span>
          {book.owned && <Badge tone={4}>ডেমো লাইব্রেরিতে</Badge>}
        </div>
        <h3 className="mt-2 text-lg font-bold">{book.title}</h3>
        <p className="mt-1 text-sm text-muted">{book.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
          <CTA to={`book/${book.id}`} secondary icon="eye">
            প্রিভিউ
          </CTA>
          {book.owned ? (
            <CTA to={`book/${book.id}`}>পড়া শুরু করো</CTA>
          ) : (
            <Btn
              variant="outline"
              onClick={() =>
                notify?.(
                  "এটি ডেমো বই স্টোর। বাস্তব কেনাকাটা, পেমেন্ট বা PDF অ্যাক্সেস এখনো সংযুক্ত নয়।",
                )
              }
            >
              অ্যাক্সেসের তথ্য
            </Btn>
          )}
        </div>
      </div>
    </article>
  );
}

export function BookStore({
  initialSubject = "",
  notify,
}: {
  initialSubject?: string;
  notify?: (s: string) => void;
}) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("সব");
  const [subject, setSubject] = useState(
    subjects.includes(initialSubject) ? initialSubject : "সব বিষয়",
  );
  const reset = () => {
    setQ("");
    setCategory("সব");
    setSubject("সব বিষয়");
  };
  const list = books.filter(
    (b) =>
      (!q.trim() ||
        `${b.title} ${b.subject} ${b.description} ${b.className}`.includes(q.trim())) &&
      (category === "সব" || b.category === category) &&
      (subject === "সব বিষয়" || b.subject === subject),
  );
  return (
    <div className={wrap}>
      <div className={section}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Head title="প্রস্তুতি বই স্টোর" tag="বই ও পাঠসামগ্রী">
            বিষয়, শ্রেণি ও পরীক্ষা অনুযায়ী বই খুঁজে দেখো। প্রিভিউ পড়ে চেনে নাও, তারপর তোমার
            লাইব্রেরিতে চালিয়ে যাও।
          </Head>
          <div className="flex flex-wrap gap-2">
            <CTA to="library" secondary icon="layers">
              আমার লাইব্রেরি
            </CTA>
            <CTA to="book/bangla-8">নমুনা বই পড়ো</CTA>
          </div>
        </div>

        <div className={`${card} mt-7 grid gap-3 !p-4 sm:!p-5`}>
          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
            <Search value={q} onChange={setQ} placeholder="বই, বিষয় বা শ্রেণি খুঁজো…" />
            <label className="grid gap-1 text-sm font-semibold">
              বিষয়
              <select className={input} value={subject} onChange={(e) => setSubject(e.target.value)}>
                {["সব বিষয়", ...subjects].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            {["সব", ...bookCategories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`min-h-11 rounded-xl border px-4 text-sm font-semibold ${category === c ? "border-brand bg-lav text-brand" : "border-line text-muted hover:border-brand"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <span>{bn(list.length)}টি বই পাওয়া গেছে</span>
          <button type="button" onClick={reset} className="min-h-11 font-semibold text-brand">
            ফিল্টার রিসেট
          </button>
        </div>

        {list.length > 0 ? (
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((b) => (
              <BookCard key={b.id} book={b} notify={notify} />
            ))}
          </div>
        ) : (
          <div className="mt-3">
            <Empty>
              এই ফিল্টারে কোনো বই পাওয়া যায়নি।{" "}
              <button type="button" onClick={reset} className="min-h-11 font-semibold text-brand">
                সব বই দেখো
              </button>
            </Empty>
          </div>
        )}

        <p className="mt-6 rounded-xl border border-line bg-canvas p-4 text-sm text-muted">
          এটি একটি ডেমো বই স্টোর। এখানে দেখানো বই, মালিকানা ও মূল্য নমুনা; কোনো বাস্তব কেনাকাটা,
          পেমেন্ট বা PDF ডাউনলোড সংযুক্ত নয়।
        </p>
      </div>
    </div>
  );
}

function BookReader({
  book,
  chapter,
  notify,
}: {
  book: Book;
  chapter: string;
  notify?: (s: string) => void;
}) {
  const raw = Number(chapter);
  const index =
    Number.isInteger(raw) && raw >= 0 && raw < book.chapters.length ? raw : 0;
  const ch = book.chapters[index];
  const progress = Math.round(((index + 1) / book.chapters.length) * 100);
  return (
    <div className={wrap}>
      <div className={section}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Nav
            to="books"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-brand"
          >
            <Icon name="back" size={16} />
            বই স্টোরে ফিরে যাও
          </Nav>
          <Badge>নমুনা প্রিভিউ · ডেমো কনটেন্ট</Badge>
        </div>

        <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="grid content-start gap-4">
            <div className="rounded-[20px] border border-line bg-canvas p-4">
              <div className="mx-auto max-w-[220px]">
                <BookCover book={book} />
              </div>
              <div className="mt-4 grid gap-2">
                <h1 className="text-2xl leading-tight font-bold">{book.title}</h1>
                <p className="text-muted">{book.tagline}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge>{book.subject}</Badge>
                  <Badge tone={4}>{book.className}</Badge>
                  <Badge tone={2}>{book.category}</Badge>
                </div>
                <p className="text-sm text-muted">{book.description}</p>
              </div>
            </div>
            <div className={`${card} grid gap-3`}>
              <h2 className="text-lg font-bold">
                {book.owned ? "ডেমো লাইব্রেরিতে আছে" : "অ্যাক্সেসের অবস্থা"}
              </h2>
              <p className="text-sm text-muted">
                {book.owned
                  ? "এই বইটি ডেমো লাইব্রেরিতে যোগ করা আছে। পাঠের অগ্রগতি নমুনা হিসেবে সংরক্ষিত।"
                  : "এই বইটির সম্পূর্ণ সংস্করণ এখনো সংযুক্ত নয়। শুধু নমুনা অধ্যায় পড়া যাবে।"}
              </p>
              {book.owned ? (
                <CTA to="library" secondary icon="layers">
                  লাইব্রেরিতে দেখো
                </CTA>
              ) : (
                <Btn
                  variant="outline"
                  onClick={() =>
                    notify?.(
                      "এটি ডেমো প্রিভিউ। বাস্তব কেনাকাটা, পেমেন্ট বা সম্পূর্ণ PDF অ্যাক্সেস নেই।",
                    )
                  }
                >
                  সম্পূর্ণ বইয়ের তথ্য
                </Btn>
              )}
              <p className="text-xs text-muted">
                নমুনা প্রিভিউ শুধু পাঠের অভিজ্ঞতা দেখানোর জন্য; এটি সরকারি পাঠ্যবই নয়।
              </p>
            </div>
          </aside>

          <div className="grid content-start gap-4">
            <section className={card}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold">সূচিপত্র</h2>
                <span className="text-sm text-muted">{bn(book.chapters.length)}টি অধ্যায়</span>
              </div>
              <ol className="mt-3 grid gap-2">
                {book.chapters.map((c, i) => (
                  <li key={c.title}>
                    <Nav
                      to={`book/${book.id}/${i}`}
                      active={i === index}
                      className={`flex min-h-11 items-center justify-between gap-3 rounded-xl border px-3 text-sm font-semibold ${i === index ? "border-brand bg-lav text-brand" : "border-line hover:border-brand"}`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="grid size-7 place-items-center rounded-full bg-canvas text-xs">
                          {bn(i + 1)}
                        </span>
                        {c.title}
                      </span>
                      <Icon name={i === index ? "book" : "chevron"} size={i === index ? 16 : 14} />
                    </Nav>
                  </li>
                ))}
              </ol>
            </section>

            <article className={`${card} overflow-hidden !p-0`}>
              <div className="border-b border-line bg-canvas p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge>নমুনা অধ্যায়</Badge>
                  <span className="text-sm text-muted">
                    অধ্যায় {bn(index + 1)} / {bn(book.chapters.length)}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold">{ch.title}</h2>
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-xs text-muted">
                    <span>পাঠের অগ্রগতি</span>
                    <span>{bn(progress)}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <p className="text-lg leading-relaxed">{ch.intro}</p>
                <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
                  <h3 className="mb-2 flex items-center gap-2 font-bold">
                    <Icon name="layers" size={17} />
                    এই অধ্যায়ে যা থাকছে
                  </h3>
                  <ul className="grid gap-2 text-muted">
                    {ch.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <Icon name="check" size={16} className="mt-1 text-brand" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 grid gap-3 leading-relaxed text-muted">
                  <p>
                    এটি একটি নমুনা পাঠ্যঅংশ। বইটির অভিজ্ঞতা দেখানোর জন্য এই ডেমো কনটেন্ট লেখা
                    হয়েছে; এটি কোনো সরকারি পাঠ্যবই, বোর্ড-অনুমোদিত কারিকুলাম বা বাস্তব অধ্যায় নয়।
                  </p>
                  <p>
                    {book.subject} পড়ার সময় প্রথমে অধ্যায়ের মূল শব্দ ও ধারণাগুলো চিহ্নিত করো,
                    তারপর নিজের ভাষায় ছোট নোট লেখো। প্রতিটি অনুচ্ছেদ শেষে একটি প্রশ্ন তৈরি করে
                    উত্তর খোঁজার অভ্যাস গড়ে তুললে মনে রাখা সহজ হয়।
                  </p>
                  <div className="rounded-xl border border-line p-4">
                    <b className="text-ink">নিজে চেষ্টা করো</b>
                    <p className="mt-1">
                      “{ch.title}” অধ্যায়ের যেকোনো দুটি ধারণা নিজের ভাষায় দুই বাক্যে লিখে ফেলো।
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line p-4">
                {index > 0 ? (
                  <Nav
                    to={`book/${book.id}/${index - 1}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 font-semibold hover:border-brand hover:text-brand"
                  >
                    <Icon name="back" size={16} />
                    আগের অধ্যায়
                  </Nav>
                ) : (
                  <span className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 font-semibold opacity-40">
                    <Icon name="back" size={16} />
                    আগের অধ্যায়
                  </span>
                )}
                {index < book.chapters.length - 1 ? (
                  <Nav
                    to={`book/${book.id}/${index + 1}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 font-semibold text-[#0B0D0C]"
                  >
                    পরের অধ্যায়
                    <Icon name="arrow" size={16} />
                  </Nav>
                ) : (
                  <Nav
                    to="books"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 font-semibold text-[#0B0D0C]"
                  >
                    বই স্টোরে ফিরে যাও
                    <Icon name="arrow" size={16} />
                  </Nav>
                )}
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookPreview({
  id = "",
  chapter = "",
  notify,
}: {
  id?: string;
  chapter?: string;
  notify?: (s: string) => void;
}) {
  const book = books.find((b) => b.id === id);
  if (!book)
    return (
      <div className={wrap}>
        <div className={section}>
          <Empty>
            এই বইটি খুঁজে পাওয়া যায়নি বা লিংকটি সঠিক নয়।{" "}
            <CTA to="books" secondary icon="">
              বই স্টোরে ফিরে যাও
            </CTA>
          </Empty>
        </div>
      </div>
    );
  return <BookReader book={book} chapter={chapter} notify={notify} />;
}

function LibraryCard({ book }: { book: Book }) {
  const chapterIndex = Math.min(
    book.chapters.length - 1,
    Math.max(0, Math.floor((book.progress / 100) * book.chapters.length)),
  );
  return (
    <article className={`${card} flex gap-3 !p-3.5`}>
      <div className="w-[76px] shrink-0">
        <BookCover book={book} compact />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone={1}>{book.subject}</Badge>
          <span className="text-xs text-muted">{book.className}</span>
        </div>
        <h3 className="mt-1 truncate font-bold">{book.title}</h3>
        <div className="mt-2">
          <div className="mb-1 flex justify-between text-xs text-muted">
            <span>অগ্রগতি</span>
            <span>{bn(book.progress)}%</span>
          </div>
          <Progress value={book.progress} />
        </div>
        <div className="mt-auto pt-3">
          <CTA to={`book/${book.id}/${chapterIndex}`}>পড়া চালিয়ে যাও</CTA>
        </div>
      </div>
    </article>
  );
}

export function Library({ notify }: { notify?: (s: string) => void }) {
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("সব বিষয়");
  const [category, setCategory] = useState("সব");
  const reset = () => {
    setQ("");
    setSubject("সব বিষয়");
    setCategory("সব");
  };
  const owned = demoOwnedBooks;
  const list = owned.filter(
    (b) =>
      (!q.trim() || `${b.title} ${b.subject} ${b.description}`.includes(q.trim())) &&
      (subject === "সব বিষয়" || b.subject === subject) &&
      (category === "সব" || b.category === category),
  );
  return (
    <div className="prostuti-public rounded-[24px] p-3 sm:p-5">
      <div className="grid gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Head title="আমার লাইব্রেরি" tag="ডেমো সংগ্রহ">
            তোমার লাইব্রেরির বই, পড়ার অগ্রগতি এবং পড়া চালিয়ে যাওয়ার জায়গা।
          </Head>
          <CTA to="books" secondary icon="book">
            বই স্টোর
          </CTA>
        </div>

        <p className="rounded-xl border border-line bg-canvas p-3 text-sm text-muted">
          এই লাইব্রেরি ডেমো ডেটা ব্যবহার করছে। এখানে দেখানো বই, মালিকানা ও অগ্রগতি বাস্তব কেনাকাটা
          বা অ্যাকাউন্টের সঙ্গে সংযুক্ত নয়।{" "}
          <button
            type="button"
            onClick={() => notify?.("লাইব্রেরি ডেমো: বাস্তব মালিকানা বা কেনাকাটা নেই।")}
            className="min-h-11 font-semibold text-brand"
          >
            বিস্তারিত
          </button>
        </p>

        <div className={`${card} grid gap-3 sm:grid-cols-[1.4fr_1fr_1fr]`}>
          <Search value={q} onChange={setQ} placeholder="আমার বই খুঁজো…" />
          <label className="grid gap-1 text-sm font-semibold">
            বিষয়
            <select className={input} value={subject} onChange={(e) => setSubject(e.target.value)}>
              {["সব বিষয়", ...subjects].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            শ্রেণি ও স্তর
            <select
              className={input}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {["সব", ...bookCategories].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <span>{bn(list.length)}টি বই</span>
          <button type="button" onClick={reset} className="min-h-11 font-semibold text-brand">
            ফিল্টার রিসেট
          </button>
        </div>

        {!owned.length ? (
          <Empty>
            তোমার লাইব্রেরি এখনো খালি।{" "}
            <CTA to="books" secondary icon="book">
              বই স্টোর দেখো
            </CTA>
          </Empty>
        ) : list.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((b) => (
              <LibraryCard key={b.id} book={b} />
            ))}
          </div>
        ) : (
          <Empty>
            এই ফিল্টারে কোনো বই পাওয়া যায়নি।{" "}
            <button type="button" onClick={reset} className="min-h-11 font-semibold text-brand">
              সব বই দেখো
            </button>
          </Empty>
        )}
      </div>
    </div>
  );
}

export function SubjectBooks({ grade }: { grade?: string }) {
  const seen = new Set<string>();
  const picks = books.filter((b) => {
    if (seen.has(b.subject)) return false;
    seen.add(b.subject);
    return true;
  });
  const list = grade
    ? [...picks].sort(
        (a, b) => Number(b.className === grade) - Number(a.className === grade),
      ).slice(0, 4)
    : picks.slice(0, 4);
  return (
    <section className={card}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="mb-1">
            <Badge>নমুনা বই</Badge>
          </div>
          <h2 className="text-xl font-bold">বিষয়ভিত্তিক বই</h2>
          <p className="text-sm text-muted">প্রতিটি বিষয়ের জন্য নমুনা বই দেখো।</p>
        </div>
        <CTA to="books" secondary icon="book">
          বই স্টোর
        </CTA>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((b) => (
          <Nav
            key={b.id}
            to={`book/${b.id}`}
            className="flex items-center gap-3 rounded-xl border border-line p-2.5 hover:border-brand"
          >
            <span className="w-10 shrink-0">
              <BookCover book={b} compact />
            </span>
            <span className="min-w-0 flex-1">
              <b className="block truncate text-sm">{b.title}</b>
              <small className="text-muted">
                {b.subject} · {b.className}
              </small>
            </span>
            <Icon name="chevron" size={15} />
          </Nav>
        ))}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";

type SubjectTheme = {
  bg: string;
  ink: string;
};

const themes: Record<string, SubjectTheme> = {
  বাংলা: { bg: "#F6E7EC", ink: "#8A2F4D" },
  ইংরেজি: { bg: "#E1F2EF", ink: "#186158" },
  গণিত: { bg: "#E9EBFB", ink: "#3A4799" },
  পদার্থবিজ্ঞান: { bg: "#ECE8FA", ink: "#5442A3" },
  রসায়ন: { bg: "#E2F4EB", ink: "#1E6A4E" },
  জীববিজ্ঞান: { bg: "#E8F2E2", ink: "#3E6B2E" },
  "তথ্য ও যোগাযোগ প্রযুক্তি": { bg: "#E4EEFA", ink: "#2A5C8F" },
  "সাধারণ বিজ্ঞান": { bg: "#F0F2DE", ink: "#5B6224" },
};

function fallbackTheme(): SubjectTheme {
  return { bg: "#EEF1EC", ink: "#3F4A3F" };
}

function Glyph({ subject, ink }: { subject: string; ink: string }): ReactNode {
  switch (subject) {
    case "বাংলা":
      return (
        <>
          <text
            x="24"
            y="34"
            textAnchor="middle"
            fontFamily="'Hind Siliguri', sans-serif"
            fontSize="27"
            fontWeight="700"
            fill={ink}
            stroke="none"
          >
            অ
          </text>
          <path d="M15 39H33" stroke={ink} strokeOpacity="0.35" fill="none" />
        </>
      );
    case "ইংরেজি":
      return (
        <>
          <text
            x="24"
            y="33"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="23"
            fontWeight="700"
            fill={ink}
            stroke="none"
          >
            Aa
          </text>
          <path d="M13 39H35" stroke={ink} strokeOpacity="0.3" fill="none" />
        </>
      );
    case "গণিত":
      return (
        <>
          <circle cx="17" cy="29" r="8" />
          <path d="M29 18L40 36H18Z" />
          <path d="M12 12H20M16 8V16" />
        </>
      );
    case "পদার্থবিজ্ঞান":
      return (
        <>
          <ellipse cx="24" cy="24" rx="17" ry="7" />
          <ellipse cx="24" cy="24" rx="17" ry="7" transform="rotate(60 24 24)" strokeOpacity="0.75" />
          <ellipse cx="24" cy="24" rx="17" ry="7" transform="rotate(120 24 24)" strokeOpacity="0.55" />
          <circle cx="24" cy="24" r="3" fill={ink} stroke="none" />
        </>
      );
    case "রসায়ন":
      return (
        <>
          <path d="M24 12L34 18V30L24 36L14 30V18Z" />
          <circle cx="24" cy="24" r="3.2" fill={ink} stroke="none" />
          <path d="M24 12V5M34 18L40 15M14 30L8 33" strokeOpacity="0.5" />
        </>
      );
    case "জীববিজ্ঞান":
      return (
        <>
          <path d="M24 39C13 34 12 21 24 11C36 21 35 34 24 39Z" />
          <path d="M24 36V17M24 24L18 20M24 29L30 25" strokeOpacity="0.65" />
        </>
      );
    case "তথ্য ও যোগাযোগ প্রযুক্তি":
      return (
        <>
          <rect x="17" y="17" width="14" height="14" rx="2.5" />
          <rect x="22" y="22" width="4" height="4" rx="1" fill={ink} stroke="none" />
          <path d="M24 17V10M24 31V38M17 24H10M31 24H38" />
          <circle cx="24" cy="10" r="1.6" fill={ink} stroke="none" />
          <circle cx="24" cy="38" r="1.6" fill={ink} stroke="none" />
          <circle cx="10" cy="24" r="1.6" fill={ink} stroke="none" />
          <circle cx="38" cy="24" r="1.6" fill={ink} stroke="none" />
        </>
      );
    default:
      return (
        <>
          <path d="M20 12H28M22 12V20L14.5 33A3.2 3.2 0 0 0 17.3 38H30.7A3.2 3.2 0 0 0 33.5 33L26 20V12" />
          <path d="M17.5 29H30.5" strokeOpacity="0.5" />
          <circle cx="21" cy="32" r="1.4" fill={ink} stroke="none" />
          <circle cx="26" cy="34" r="1.1" fill={ink} stroke="none" />
        </>
      );
  }
}

export function SubjectIcon({
  subject,
  size = 76,
  className = "",
}: {
  subject: string;
  size?: number;
  className?: string;
}) {
  const t = themes[subject] ?? fallbackTheme();
  const art = Math.round(size * 0.62);
  return (
    <span
      aria-hidden="true"
      className={`relative grid shrink-0 place-items-center ${className}`}
      style={{
        width: size,
        height: size,
        background: t.bg,
        borderRadius: Math.round(size * 0.26),
        border: `1px solid ${t.ink}22`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.7), 0 10px 22px -16px ${t.ink}66`,
      }}
    >
      <svg
        viewBox="0 0 48 48"
        width={art}
        height={art}
        fill="none"
        stroke={t.ink}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Glyph subject={subject} ink={t.ink} />
      </svg>
      {size >= 56 && (
        <span
          className="absolute bottom-2 rounded-full bg-[oklch(0.83_0.24_150)]"
          style={{ width: 5, height: 5 }}
        />
      )}
    </span>
  );
}

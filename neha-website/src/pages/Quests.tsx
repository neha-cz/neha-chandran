import type { CSSProperties, ReactNode } from "react";
import PageTitle from "@/components/PageTitle";
import { prose } from "@/components/Prose";

type Quest = {
  label: string;
  color: string;
  ink: string;
  tilt: number;
  postmark?: boolean;
  icon: ReactNode;
  text: ReactNode;
};

const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "h-14 w-14",
  "aria-hidden": true,
} as const;

const MountainIcon = () => (
  <svg {...iconProps}>
    <path d="M4 40L17 19L23 27L30 15L44 40Z" />
    <path d="M26.6 21L30 15L33.4 21L31.2 19.6L29.2 21.2Z" />
    <path d="M30 15V12" />
    <ellipse cx="30" cy="10.5" rx="5.5" ry="1.8" />
    <path d="M25 10.5V9.2C25 8.4 35 8.4 35 9.2V10.5" />
  </svg>
);

const HelicopterIcon = () => (
  <svg {...iconProps}>
    <path d="M9 15H35M22 15V20" />
    <ellipse cx="21" cy="26" rx="10" ry="6" />
    <path d="M13 25.5C13.5 22.5 16.5 20.5 21 20.3V25.5Z" />
    <path d="M31 25L43 22M43 18.5V25.5" />
    <path d="M16 32V36M26 32V36M12 36H31" />
  </svg>
);

const CapitolIcon = () => (
  <svg {...iconProps}>
    <path d="M24 5V9" />
    <path d="M22.5 9H25.5V11H22.5Z" />
    <path d="M15 21C15 14.5 19 11 24 11C29 11 33 14.5 33 21" />
    <path d="M13 21H35V24H13Z" />
    <path d="M17.5 24V21M21 24V21M24.5 24V21M28 24V21M31 24V21" />
    <path d="M6 28L24 24.5L42 28Z" />
    <path d="M8 28H40" />
    <path d="M11 30V38M17 30V38M23 30V38M29 30V38M35 30V38" />
    <path d="M6 38H42M4 42H44" />
  </svg>
);

const BeltIcon = () => (
  <svg {...iconProps}>
    <path d="M4 20.5H20M4 27.5H20M28 20.5H44M28 27.5H44" />
    <rect x="20" y="19" width="8" height="10" rx="1.5" />
    <path d="M22 29L16 42.5L20 43.5L24 31" />
    <path d="M26 29L32 42.5L28 43.5L24 31" />
    <path d="M17.2 39.4L20.8 40.4M18 37.2L21.6 38.2" />
  </svg>
);

const quests: Quest[] = [
  {
    label: "Wanderer",
    color: "#46628f",
    ink: "#eef1ff",
    tilt: -3,
    postmark: true,
    icon: <MountainIcon />,
    text: (
      <>
        Visited 21 countries, 24 states in the U.S., and more cities than I can count. The coolest
        place I&apos;ve ever been to was the 360-degree revolving restaurant atop Mount Schilthorn
        in Switzerland, where James Bond was filmed in 1969.
      </>
    ),
  },
  {
    label: "Thrill seeker",
    color: "#5e7b74",
    ink: "#eef3ee",
    tilt: 2.5,
    icon: <HelicopterIcon />,
    text: (
      <>
        Taken a helicopter tour in Alaska and landed on a glacier, climbed a waterfall and
        roller-coastered through the mountains in Jamaica, parasailed in Punta Cana, and gone
        snorkeling in Cozumel and Kailua-Kona.
      </>
    ),
  },
  {
    label: "Advocate",
    color: "#556885",
    ink: "#eef1ff",
    tilt: -1.5,
    icon: <CapitolIcon />,
    text: (
      <>
        Lobbied for education, energy, and mental health reform at Capitol Hill, partnered with six
        congressional offices, and sponsored various bills.
      </>
    ),
  },
  {
    label: "Black belt",
    color: "#2e3150",
    ink: "#e9e6ff",
    tilt: 2,
    postmark: true,
    icon: <BeltIcon />,
    text: <>Obtained a second-degree black belt and assistant instructor certification in Taekwondo when I was 13.</>,
  },
];

function Postmark() {
  return (
    <svg
      viewBox="0 0 96 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden
      className="quest-postmark"
    >
      <circle cx="18" cy="20" r="15" />
      <circle cx="18" cy="20" r="11" strokeDasharray="1.5 2" />
      {[12, 18, 24, 30].map((y) => (
        <path key={y} d={`M38 ${y}q4.5 -3.5 9 0t9 0t9 0t9 0t9 0t9 0`} />
      ))}
    </svg>
  );
}

function Stamp({ quest }: { quest: Quest }) {
  return (
    <div className="quest-stamp" style={{ "--tilt": `${quest.tilt}deg` } as CSSProperties}>
      <div className="quest-stamp-face" style={{ background: quest.color, color: quest.ink }}>
        {quest.icon}
      </div>
      {quest.postmark && <Postmark />}
    </div>
  );
}

export default function Quests() {
  return (
    <>
      <PageTitle as="h2">Side Quests</PageTitle>
      <p className={`mt-2 italic text-[#34304d]/80 md:mt-3 ${prose}`}>I have…</p>
      <ul className="mt-6 grid grid-cols-1 gap-x-12 gap-y-9 md:grid-cols-2">
        {quests.map((quest) => (
          <li key={quest.label} className="quest group flex items-start gap-5">
            <Stamp quest={quest} />
            <p className={`pt-1 text-left ${prose}`}>{quest.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

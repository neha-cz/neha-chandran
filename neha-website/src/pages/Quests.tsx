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

const CoinIcon = () => (
  <svg {...iconProps}>
    <circle cx="24" cy="24" r="14" />
    <circle cx="24" cy="24" r="10.5" strokeDasharray="1.4 2.2" />
    <text
      x="24"
      y="28.5"
      textAnchor="middle"
      fontSize="12"
      fill="currentColor"
      stroke="none"
      fontFamily="serif"
    >
      1¢
    </text>
  </svg>
);

const PizzaIcon = () => (
  <svg {...iconProps}>
    <path d="M8 12Q24 4 40 12L24 42Z" />
    <path d="M9.6 15.2Q24 8.2 38.4 15.2" />
    <circle cx="20" cy="19" r="2.4" />
    <circle cx="28.5" cy="20.5" r="2" />
    <circle cx="24" cy="28.5" r="2.2" />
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
    label: "Collector",
    color: "#3d3f73",
    ink: "#e9e6ff",
    tilt: -1.5,
    icon: <CoinIcon />,
    text: (
      <>
        Been collecting souvenir pennies, shot glasses, stamps, Pokemon trading cards, comic
        books, action figures, and Matchbox cars since I was a child.
      </>
    ),
  },
  {
    label: "Small joys",
    color: "#6a6aa6",
    ink: "#f1f0ff",
    tilt: 3,
    postmark: true,
    icon: <PizzaIcon />,
    text: (
      <>
        Made pizza from scratch with my mom, learned to play at least four 5SOS songs on the
        piano, photographed the Milky Way.
      </>
    ),
  },
  {
    label: "Black belt",
    color: "#2e3150",
    ink: "#e9e6ff",
    tilt: -2,
    icon: <BeltIcon />,
    text: <>Obtained a second-degree black belt in Taekwondo when I was 13.</>,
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

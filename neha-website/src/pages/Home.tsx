import PagePanel from "@/components/PagePanel";
import PageTitle from "@/components/PageTitle";

const linkClass =
  "cursor-pointer text-[#34304d]/65 transition-colors duration-200 hover:text-[#6b3a5b]";

const socials = [
  { label: "linkedin", href: "https://www.linkedin.com/in/nehachandran18/" },
  { label: "github", href: "https://github.com/neha-cz" },
  { label: "substack", href: "https://nehacz.substack.com/" },
  { label: "email", href: "mailto:nehachandran@uchicago.edu" },
];

const textClass = "text-[0.94rem] leading-snug md:text-[1.04rem] md:leading-relaxed";
const headingClass = "mb-3 text-[1.2rem] font-normal tracking-wide md:text-[1.3rem]";

export default function Home() {
  return (
    <PagePanel
      hideScrollbar
      header={<PageTitle>Hi, I&apos;m Neha Chandran :)</PageTitle>}
    >
      <div className="mt-2 grid grid-cols-1 gap-x-12 text-left md:mt-3 md:grid-cols-[minmax(0,1fr)_18rem]">
        <section>
        <h3 className={headingClass}>About me</h3>
          <p className={textClass}>
            Much of my life has been guided by two questions: why do humans behave the way they do,
            and why is the universe structured the way it is? I believe these questions are
            connected, and I&apos;m obsessed with deciphering the patterns between them. That desire
            has fundamentally shaped the way I view the world. To understand the universe, I study
            individual particles: how optical tweezers move cold atoms, how electrons tunnel through
            Josephson junctions, how photons travel through fiber. To understand humans, I study
            larger social structures: how consumerism masks authenticity, how bureaucracy warps
            morality, how power tends to corrupt.
          </p>
          <p className={`mt-3 ${textClass}`}>
            I see every experience in life as another piece of the puzzle in understanding these
            questions, and I&apos;m driven by the desire to collect as many pieces as I can. I want
            to be consumed by everything the world has to offer, fall in love with people and ideas,
            make beautiful memories, chase strange ambitions, and never let myself settle. The more
            I live, the closer I get to understanding the forces that shape our reality and our existence. 
            In this way, I am fundamentally a maximalist: someone who thinks, feels, and
            dreams intensely.
          </p>
          <p className={`mt-3 ${textClass}`}>
            My life&apos;s mission is to turn my curiosities into concrete things that other people
            can experience too. I study computer science and cognitive science at the University of
            Chicago, and spend most of my time tinkering with ideas that push the boundaries of what's possible.
          </p>
        </section>
        <section className="mt-5 md:mt-0 md:border-l md:border-[#34304d]/15 md:pl-9">
          <h3 className={headingClass}>Interests</h3>
          <ul className={`ml-2.5 list-disc space-y-0.5 pl-5 md:ml-0 md:pl-5 md:whitespace-nowrap ${textClass}`}>
            {[
              "Quantum software",
              "AI alignment/interpretability",
              "Optical engineering",
              "Dissipative dynamics",
              "Startups/VCs",
              "Political theory",
              "Postmodernism",
              "Quantum mechanics",
              "Consciousness",
              "Infinities",
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-auto flex justify-end gap-x-2.5 pt-6 text-[0.78rem] leading-none md:text-[0.82rem]">
        {socials.map(({ label, href }, i) => (
          <span key={label} className="flex items-center gap-x-2.5">
            {i > 0 && (
              <span className="select-none text-[#34304d]/35" aria-hidden>
                |
              </span>
            )}
            <a
              href={href}
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className={linkClass}
            >
              {label}
            </a>
          </span>
        ))}
      </div>
    </PagePanel>
  );
}

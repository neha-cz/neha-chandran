import PageTitle from "@/components/PageTitle";
import { cn } from "@/lib/utils";

import heroNeutralAtom from "@/assets/work/hero-neutral-atom.jpg";
import atomMovementGate from "@/assets/work/atom-movement-gate.png";
import atomBlockLayout from "@/assets/work/atom-block-layout.png";
import atomSurfaceCodeCnot from "@/assets/work/atom-surface-code-cnot.png";

import heroQkd from "@/assets/work/hero-qkd.jpg";
import qkdEndpointArchitecture from "@/assets/work/qkd-endpoint-architecture.png";
import qkdPoincareBases from "@/assets/work/qkd-poincare-bases.png";
import qkdMziReceiverChip from "@/assets/work/qkd-mzi-receiver-chip.png";

import heroSuperconducting from "@/assets/work/hero-superconducting.jpg";
import noiseQnsPink from "@/assets/work/noise-qns-pink.png";
import noiseArmaSpectra from "@/assets/work/noise-arma-spectra.png";
import noiseHeatmap from "@/assets/work/noise-heatmap.png";

import heroPhotonics from "@/assets/work/hero-photonics.jpg";
import photonHardwareSetup from "@/assets/work/photon-hardware-setup.jpg";
import photonCoincidences from "@/assets/work/photon-coincidences.jpg";
import photonGroverCircuit from "@/assets/work/photon-grover-circuit.png";

import heroSuperfluidHelium from "@/assets/work/hero-superfluid-helium.jpg";

type Figure = { src: string; caption: string };

type Project = {
  title: string;
  meta: string;
  stack: string[];
  description: string;
  hero: { src: string; alt: string; credit: string; creditHref: string };
  figures: Figure[];
};

const projects: Project[] = [
  {
    title: "Neutral atom movement scheduler and compiler",
    meta: "Infleqtion · Summer 2026",
    stack: ["Python", "Cirq", "Superstaq", "Graph algorithms"],
    description:
      "An open-source, Cirq-native compiler that turns quantum circuits into physical atom-movement instructions for neutral-atom hardware. My algorithm derives the atom grid layout and rearrangement steps directly from a circuit's logical patch geometry while respecting acousto-optic deflector constraints. Benchmarked against the MQT HyRoNA compiler, it needs up to 96% fewer steps.",
    hero: {
      src: heroNeutralAtom,
      alt: "Magneto-optical trap of a neutral-atom quantum computer",
      credit: "QuEra Computing, CC BY 4.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:QuEra_Aquila_Magneto-Optical_Trap_2.jpg",
    },
    figures: [
      { src: atomMovementGate, caption: "The MovementGate() operation" },
      { src: atomBlockLayout, caption: "Block-aware initial layout" },
      { src: atomSurfaceCodeCnot, caption: "Surface-code encoded CNOT" },
    ],
  },
  {
    title: "Integrated photonics-based quantum key distribution (QKD) terminal",
    meta: "UChicago Space Program, Zhong Lab · 2025–present",
    stack: ["Jones calculus", "Interferometry", "Silicon photonics"],
    description:
      "Optical terminals for PULSE-Q, a 12U CubeSat mission to demonstrate space-to-ground quantum key distribution. I lead the quantum and optics engineering teams: I built a Jones-calculus polarization model to bound laser-to-fiber coupling misalignment and am designing a dual-rail silicon photonic transmitter and receiver that uses MZI meshes to adjust turbulence-distorted light.",
    hero: {
      src: heroQkd,
      alt: "Illustration of laser links between a satellite and Earth",
      credit: "NASA Goddard / Dave Ryan, public domain",
      creditHref: "https://commons.wikimedia.org/wiki/File:Lcrd_new.jpg",
    },
    figures: [
      { src: qkdEndpointArchitecture, caption: "Source and receiver endpoint architecture" },
      { src: qkdPoincareBases, caption: "BB84 states on the Poincaré sphere" },
      { src: qkdMziReceiverChip, caption: "MZI-mesh polarization-recovery receiver chip" },
    ],
  },
  {
    title: "Python library for superconducting qubit noise characterization",
    meta: "Johns Hopkins Applied Physics Laboratory · 2024–2025",
    stack: ["Python", "NumPy", "SciPy", "ARMA models"],
    description:
      "A small Python library to characterize, predict, and visualize time-dependent noise in superconducting transmon devices using quantum noise spectroscopy (QNS)-informed ARMA models. I ran T1 and T2 characterization experiments and applied Welch transforms to model white, pink, and Lorentzian spectral noise in the extracted coherence-time data.",
    hero: {
      src: heroSuperconducting,
      alt: "Rendering of a superconducting quantum processor chip",
      credit: "Google, CC BY 3.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Google_Sycamore_Chip_002.png",
    },
    figures: [
      { src: noiseQnsPink, caption: "QNS analysis for pink noise" },
      { src: noiseArmaSpectra, caption: "Time-dependent noise spectra" },
      { src: noiseHeatmap, caption: "Spectral power heatmaps" },
    ],
  },
  {
    title: "Polarization encoded single-photon interferometer hardware",
    meta: "Independent research · IEEE QCE 2024, QIP 2025",
    stack: ["ThorLabs Quantum Optics Kit", "Perceval", "Qiskit"],
    description:
      "A single-photon, two-qubit quantum computing scheme that encodes qubits in spatial-mode polarization states, enabling Bell state entanglement and Grover's algorithm on a single photon. I built the interferometer from scratch with a 405 nm pump laser, a BBO crystal, and single-photon detectors to verify photon coincidences and validate entanglement.",
    hero: {
      src: heroPhotonics,
      alt: "Violet laser beams splitting through glass prisms",
      credit: "Nikk, CC BY 2.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Beam_splitting_prisms_with_blue_laser.jpg",
    },
    figures: [
      { src: photonHardwareSetup, caption: "Interferometer hardware setup" },
      { src: photonCoincidences, caption: "Photon counts and coincidences" },
      { src: photonGroverCircuit, caption: "Grover's algorithm in Perceval" },
    ],
  },
];

const otherProjects = [
  { name: "google-fly-runner", skill: "PyTorch", href: "https://github.com/neha-cz/google-fly-runner" },
  { name: "bowlbarium", skill: "Python", href: "https://github.com/neha-cz/bowlbarium" },
  { name: "KALEIDO", skill: "Python", href: "https://github.com/neha-cz/KALEIDO" },
  { name: "ebh-transformers", skill: "PyTorch", href: "https://github.com/neha-cz/ebh-transformers" },
  { name: "qupid", skill: "QuTiP", href: "https://github.com/neha-cz/qupid" },
  { name: "planckton", skill: "Python", href: "https://github.com/neha-cz/planckton" },
  { name: "uniqorn", skill: "Swift", href: "https://github.com/neha-cz/uniqorn" },
  { name: "taurtle", skill: "Manim", href: "https://github.com/neha-cz/taurtle" },
  { name: "RISQ", skill: "Jupyter", href: "https://github.com/neha-cz/RISQ" },
];

const currentProject = {
  title: "Helium-3 extraction with superfluid entropy filters",
  description:
    "Computationally modeling and simulating helium-3 extraction from superfluid helium-4 using entropy filters and the fountain effect. I'm researching engineering metrics like separation factor per stage, filter pore size, throughput, and energy per liter of helium-3 to compare how effective this process is versus standard distillation.",
  hero: {
    src: heroSuperfluidHelium,
    alt: "Glowing liquid helium in a glass cryostat",
    credit: "Alfred Leitner, public domain",
    creditHref: "https://commons.wikimedia.org/wiki/File:Liquid_Helium.jpg",
  },
};

function HeroFigure({ hero, className }: { hero: Project["hero"]; className?: string }) {
  return (
    <figure className={cn("md:self-center", className)}>
      <div className="group relative overflow-hidden rounded-xl shadow-[0_18px_40px_-12px_rgba(52,40,60,0.45),0_0_36px_-8px_rgba(212,214,255,0.35)] ring-1 ring-[#34304d]/15">
        <img
          src={hero.src}
          alt={hero.alt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover contrast-[1.05] saturate-[0.92] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[#8f93ff]/15 mix-blend-soft-light"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_70px_16px_rgba(14,12,40,0.55)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent"
        />
      </div>
      <figcaption className="mt-1 text-right text-[0.66rem] text-[#34304d]/45">
        Image:{" "}
        <a
          href={hero.creditHref}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-2 hover:text-[#34304d]/80 hover:underline"
        >
          {hero.credit}
        </a>
      </figcaption>
    </figure>
  );
}

function ProjectCard({ project, flipped }: { project: Project; flipped: boolean }) {
  return (
    <article className="border-t border-[#34304d]/20 pt-8 first:border-t-0 first:pt-0">
      <div
        className={cn(
          "grid grid-cols-1 gap-4 md:gap-6",
          flipped ? "md:grid-cols-[3fr_2fr]" : "md:grid-cols-[2fr_3fr]"
        )}
      >
        <HeroFigure hero={project.hero} className={cn(flipped && "md:order-2")} />

        <div>
          <h2 className="text-[1.25rem] leading-tight md:text-[1.45rem]">{project.title}</h2>
          <p className="mt-1.5 text-[0.82rem] text-[#34304d]/65 md:text-[0.88rem]">
            {project.meta}
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#34304d]/25 px-2.5 py-0.5 text-[0.72rem] text-[#34304d]/80 md:text-[0.76rem]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.94rem] leading-snug md:text-[1.04rem] md:leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {project.figures.map((figure) => (
          <figure key={figure.caption}>
            <a
              href={figure.src}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <img
                src={figure.src}
                alt={figure.caption}
                loading="lazy"
                className="h-36 w-full object-contain sm:h-28 md:h-32"
              />
            </a>
            <figcaption className="mt-1 text-[0.72rem] italic leading-snug text-[#34304d]/70 md:text-[0.76rem]">
              {figure.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <>
      <PageTitle as="h2">Technical Work</PageTitle>
      <div className="mt-2 text-left md:mt-3">
        <div className="mt-4 space-y-10 md:mt-5">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} flipped={index % 2 === 0} />
          ))}
        </div>

        <section className="mt-14 border-t border-[#34304d]/20 pt-8">
          <h2 className="text-[1.25rem] leading-tight md:text-[1.45rem]">Other projects</h2>
          <ul className="mt-4 gap-x-10 sm:columns-2 md:columns-3">
            {otherProjects.map((item) => (
              <li key={item.name} className="break-inside-avoid">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border-b border-[#34304d]/20 py-3.5"
                >
                  <span className="block text-[1.05rem] leading-tight transition-colors duration-200 group-hover:text-[#3e4276] md:text-[1.12rem]">
                    {item.name}
                    <span
                      aria-hidden
                      className="ml-1.5 inline-block text-[0.8em] text-[#34304d]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3e4276]/80"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="mt-1 block font-mono text-[0.7rem] tracking-wide text-[#34304d]/55 md:text-[0.74rem]">
                    {item.skill}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 border-t border-[#34304d]/20 pt-8">
          <h2 className="text-[1.25rem] leading-tight md:text-[1.45rem]">Currently working on</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-[2fr_3fr] md:gap-6">
            <HeroFigure hero={currentProject.hero} />
            <div className="md:self-center">
              <h3 className="text-[1.1rem] leading-tight md:text-[1.25rem]">
                {currentProject.title}
              </h3>
              <p className="mt-3 text-[0.94rem] leading-snug md:text-[1.04rem] md:leading-relaxed">
                {currentProject.description}
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

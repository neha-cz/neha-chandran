import { useRef, useState, type ReactNode } from "react";
import PageTitle from "@/components/PageTitle";
import { InlineMath } from "@/components/Math";
import { P, SceneBreak, prose } from "@/components/Prose";

type Essay = { title: string; opening: string; body: ReactNode };

const essays: Essay[] = [
  {
    title: "Sincerely, a narcissist",
    opening:
      "His palms sink into the sludge below him, lumps of the stuff wedging into the crevices between his chipped nails and swollen fingertips.",
    body: (
      <>
        <P>
          His palms sink into the sludge below him, lumps of the stuff wedging into the crevices
          between his chipped nails and swollen fingertips. A leech clings onto his knuckles, its
          needle-like proboscis piercing his peeling skin, drinking his blood with worshipful
          fervor. He does not seem to acknowledge this. His gaze remains fixed on the face in the
          river staring up at him, its chiseled features glistening in the soft moonlight. His
          grimy hand plunges toward the water and the impact suddenly sends the face rippling
          away.
        </P>
        <P>
          My eyelashes are uneven. I have been doing my mascara for the past fifteen minutes and
          I cannot seem to resolve the clumps on my left lashes. There is an ugly zit blooming by
          my jaw, and I frantically swipe concealer across it and pat my face down with
          foundation. The relief is evanescent, though, because within thirty seconds I notice
          that the powder of my foundation has made my skin look cakey, so I smear blush across
          my cheeks to hide it and drown my face in setting spray. It takes me approximately 45
          minutes to get ready on a good day, an hour on average, and can easily become two hours
          if I need to wash my hair.
        </P>
        <P>
          I lean in towards the mirror, my face inches from the glass, and examine myself with a
          rabid kind of fascination. I tilt my head, purse my lips, and suck in my stomach until
          I can barely breathe. I imagine another pair of eyes watching me, carefully following
          my every movement and consuming me with the intensity of their gaze. I watch myself
          being watched, and a sickly warmth begins to spread over my body. I smile at the thought
          of being desired, feeding on the pleasure of an invented audience.
        </P>
        <P>
          At night my makeup still clings onto my now greasy skin, dried mascara ossifying my
          lashes, lipstick clotting in the peeling corners of my mouth, its skin torn from a
          day&apos;s worth of compulsive picking. I cannot bring myself to wipe it off. Even alone
          in my bedroom, I feel an inexplicable compulsion to preserve the face I have mutated for
          an audience that only exists inside my mind. It&apos;s 2 AM when I finally get the
          courage to wash my face, and I stare at the mirror feeling my diaphragm constricting
          once again. There is no one there, but I continue to perform. I am both the spectacle
          and the spectator, trapped in a panopticon and surveilled by my own self.
        </P>
        <P>
          Narcissus was vain simply because he enjoyed looking at himself. I am vain because I
          enjoy imagining how others might enjoy looking at me. His vanity feels more innocent and
          self-contained in comparison – he was deeply in love with his own reflection, removed
          from the eyes of anyone else. My vanity always seems to require an audience. I cannot
          simply admire myself; I must imagine myself being admired and can only derive pleasure
          from objectifying myself. I don&apos;t want to stop. I don&apos;t even <em>want to</em>{" "}
          want to stop. It has become so deeply ingrained in me that I can no longer tell where
          the performance ends and I begin.
        </P>
        <P>
          I am not like Narcissus. To be like Narcissus would be much simpler and much sadder.
        </P>
      </>
    ),
  },
  {
    title: "Guilty pleasure",
    opening: "They are talking about wanting to be better people and I am drowning.",
    body: (
      <>
        <P>
          They are talking about wanting to be better people and I am drowning. Drowning in the
          weight of their introspection, their acute self-scrutiny suffocating my lungs. I try to
          point to some deep-rooted flaw, some selfish desire, some perverted impulse, anything I
          can regurgitate to condemn my younger self. My mouth is dry. All I have are hours spent
          delightfully indulging in gossip about people I hardly knew, the nostalgia-soaked
          vapidity of my teenage years. And the shame of missing it.
        </P>
        <P>
          I remember back in high school the dry plaster wall would press itself against our
          backs as the fluorescent ceiling lights scorched our eyes, and the suburban dread
          glistened in full glamour. The air was drenched with a collective banality, a moment of
          vapid serenity we shared in the midst of the intensity of adolescence. There was a
          certain comfort in being able to express
          ourselves so freely among each other, to know that we did not necessarily need to
          perform intellect to be accepted. To be vain and trite, to not care about the futility
          of our conversations.
        </P>
        <P>
          Maybe futility is the wrong word. It implies everything we ever talked about was
          utterly useless, and I don&apos;t think that&apos;s true. Not when conversations about
          who broke up with whom gave way to confessions of our own insecurities. Not when a week
          before graduation, I found myself breaking down in the backseat of my best
          friend&apos;s car, limbs tangled together, tears dampening each other&apos;s hair. The
          hazy afternoon sunlight catching on the necklace she had given me for my birthday.
          Vapidity birthed some of the deepest intimacy I have ever known.
        </P>
        <P>
          I am exhausted from feeling shame and repulsion towards my younger self and old friends.
          How sanctimonious of me, to put so much distance between myself and the people I once
          surrounded myself with. How performative of me, to insist I needed to outgrow every
          superficial impulse that once made me feel so human.
        </P>
        <P>
          There are days when I do not care to think about things beyond myself. Days when I
          don&apos;t police every passing thought or fleeting pleasure. Days when I want to flood my brain with gossip and rumors.
          Sometimes all I want is to sit in a circle of people I love, talking about people we
          hardly know, and allowing the conversation to amount to nothing. How freely we could
          exist, without the constant burden of becoming someone better.
        </P>
      </>
    ),
  },
  {
    title: "Better as a concept",
    opening: "I loved the rose plant by our house.",
    body: (
      <>
        <P>
          I loved the rose plant by our house. It grew in the patch of black soil near the
          garage, blossoming into soft shades of rouge and ivory every summer, in an absurd
          juxtaposition with the sterile beige of the garage door. I loved how the dewy petals
          unfurled into a gorgeous pattern resembling the Fibonacci spiral, my then favourite
          concept in math.
        </P>
        <P>
          I would search for the Fibonacci sequence everywhere I went. Beach trips were
          interrupted by spiral-shaped seashells sunken into the scorching sand, evening autumn
          walks interrupted by pinecones whose scales were arranged in bidirectional spirals, in
          the mirror I wondered if my proportions matched the golden ratio of the Vitruvian man.
        </P>
        <P>
          There was a certain comfort in believing that the intricate geometries and patterns of
          the universe were intentional. It gave me a sense of purpose. Meaning. Fulfilment. As
          if the universe was handcrafted and then served to me – individually – on a silver
          platter and that was the reason why I should feel compelled to make something of my
          life. The logical fallacy should have been evident from the minute I read Sagan&apos;s{" "}
          <em>Pale Blue Dot</em>, yet I seemed only to have intellectually digested the
          insignificance of humanity without actually applying this rationality to my own
          beliefs.
        </P>
        <P>
          My hunger for meaning was insatiable. Every moment in my life needed to be binned into
          some category of poetic significance in order for me to consider its importance. My
          very real emotions became discarded and replaced with projections that aligned with
          some sort of aestheticized persona:
        </P>
        <blockquote className={`mb-3 ml-2.5 pl-5 italic md:ml-3.5 md:pl-6 ${prose}`}>
          I feel like a soldier bleeding out in a ditch in a forest, fallen so deep that no one
          can see him, but he feels everything, down to the tree branch digging into his ribcage
          and the maggots crawling over his skin. And he&apos;ll die there slowly, his flesh
          rotting as they consume him inch by inch until there is nothing left.
        </blockquote>
        <P>
          Maybe there was an honest rawness when I wrote this, but I suspect that the primary
          function was to glamorize my emotions into visceral, poetically grotesque prose echoing
          the likes of Edgar Allan Poe and H.P. Lovecraft. The concept of how I felt mattered
          more than how I actually felt.
        </P>
        <P>
          But I think there&apos;s much more to it than simply the fact that I derived so much
          cosmic purpose from romanticization. I think I was also in part driven by fear. Because
          ironically, no amount of symbolic lyricism will ever reach the intensity of life in its
          rawest, most unglamorized form. To have to sit silently with my emotions brewing in the
          pits of my stomach, truly feeling every tug of grief, bite of shame, bubbling of anger,
          heave of guilt – and to know that there was no divine force or handcrafted universe
          that caused it – is a terrifying reality to face. To know that my flaws don&apos;t make
          me some “tragic hero”, but unostentatiously a person who has hurt other people because
          of them.
        </P>
        <P>
          The roses and the seashells and the pinecones and the human body are all beautiful
          feats of nature. There is some mathematical elegance in their patterns, but I wonder
          how much of it my younger self found, and how much she imposed.
        </P>
        <P>
          Because fundamentally, that is all that they are. A rose. A seashell. A pinecone. A
          body.
        </P>
      </>
    ),
  },
  {
    title: "So where is Waldo, really?",
    opening: "Supposedly, in every “Where’s Waldo” puzzle, the man of our interest stands nonchalantly in plain sight.",
    body: (
      <>
        <P>
          Supposedly, in every “Where&apos;s Waldo” puzzle, the man of our interest stands
          nonchalantly in plain sight. Yet with the bustling cityscapes, the crowd of people, and
          the tantalizing distractions of striped colors, finding Waldo seems impossible. After
          hours of painful scrutiny, our curiosity shifts into mind-gnawing frustration, and we
          begin to prompt the infamous question: is Waldo even here?
        </P>
        <P>
          Tenaciously grasping our mission, we return to the page but are quickly met with
          drooping eyelids and a blurring mind. Reality warps, as if we are living in
          Dali&apos;s <em>Persistence of Memory</em>, but instead of melting clocks, we are
          surrounded by an explosion of red and white stripes. Our thoughts start to wander,
          incredulity blankets our minds. Perhaps the Creator purposefully hid Waldo from us, and
          he would only appear at a given moment. So until then, where could he possibly be?
        </P>
        <P>
          By the principles of physics and ignoring the Many Worlds Interpretation, he must exist
          somewhere in our four-dimensional universe. Well, eleven-dimensional if you ask the
          string theorists. This blend of three spatial and one temporal dimension in a unified
          spacetime continuum can be modeled using a pseudo-Riemannian manifold. While we exist
          at point <InlineMath math="p" />, Waldo is located at an entirely different point on
          the manifold.
        </P>
        <P>
          He exists, then, in the realm of metaphysical space, along with our consciousness and
          the sea of hypotheticals we lose sleep over at night. He floats through the air, thick
          with broken promises, lost dreams, and damaged souls. A place where abstract concepts
          have morphed into concrete pillars and concrete ones have never looked more fluid. He
          speaks in a tongue that can only be described as multivariable calculus and drinks
          verses from the Creator&apos;s chalice.
        </P>
        <SceneBreak />
        <P>
          “You look different today,” Waldo said, arms folded as he glided through the stretch
          of dark gray metaclouds. Today&apos;s-Answer-to-the-Crossword (TATTC) shook her head,
          smiling. She, too, was hidden in the realm of metaphysical space.
        </P>
        <P>
          “The theme today is ‘words that rhyme’,’ ” she replied, wagging a karaoke mic. Her
          white and black squares were meticulously organized in a clean spiral pattern, much
          like the keys of a piano. Waldo smiled, amazed by her beauty.
        </P>
        <P>
          Shaking his head, he mumbled, “I wish I had a theme in every puzzle. You don&apos;t
          understand how sick I am of these clothes.” He looked down at his tattered striped red
          shirt and blue jeans. When&apos;s the last time I washed these? he wondered. Had they
          been in the physical world, he would stink.
        </P>
        <P>
          “Well, if it makes you feel better, you&apos;re the only one on the whole page who
          looks like that,” TATTC said with a grin. “I&apos;m envious of how special you are.”
          To that, Waldo felt a surge of warmth. His time spent in the realm was always more fun
          when TATTC was around. As long as she was with him, he was happy.
        </P>
        <P>
          Before he could respond, he noticed her aura beginning to fade. Her fingers crumbled
          into dark gray flakes that swirled through the air around them. It was almost as if
          Thanos had snapped his fingers and created another Blip. Slowly, the effect began to
          spread through her entire body until a pile of ash remained in front of him. The space
          around them began to twist and curve in odd shapes, and within seconds, it was as if
          her existence had been wiped entirely from the realm. This phenomenon would happen
          every day, thousands of times a day, whenever someone from the physical world solved
          the crossword. It was simply a mechanism to transport her to point{" "}
          <InlineMath math="p" /> of the manifold, not unlike the Chicago L, as the humans call
          it.
        </P>
        <P>Grumbling under his breath, Waldo wondered, when will I be found?</P>
        <SceneBreak />
        <P>
          Reaching him is impossible by classical means and would require the formation of a
          Lorentzian traversable wormhole between our two points on the manifold. As we are about
          to give up hope, the Creator finally bored of our misery, decides to snap His fingers
          and form the four-dimensional tunnel. Spacetime warps tremendously, and slowly but
          surely, his existence manifests onto the page.
        </P>
        <P>
          An inexplicable bliss floods through our body and shouts of victory echo through our
          house. The Creator, however, is quick to cover His tracks. He leaves a last seed of
          thought in our minds: Waldo was never hidden; he was within ourselves, waiting to be
          discovered. As we searched through the physical and metaphysical realms, we
          inadvertently embarked on a quest to find meaning in the chaos. Perhaps the fabric of
          the universe had fundamentally been changed by the wormhole, but so had the fabric of
          our beings.
        </P>
      </>
    ),
  },
];

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

function Contents({
  onOpen,
  onAnimationEnd,
  className,
}: {
  onOpen?: (index: number) => void;
  onAnimationEnd?: () => void;
  className?: string;
}) {
  return (
    <div
      className={`book-sheet book-contents ${className ?? ""}`}
      onAnimationEnd={(e) => e.target === e.currentTarget && onAnimationEnd?.()}
    >
      <h2 className="book-contents-title">Contents</h2>
      <ol className="mt-8 space-y-6 md:mt-10">
        {essays.map((essay, i) => (
          <li key={essay.title}>
            <button
              type="button"
              disabled={!onOpen}
              onClick={() => onOpen?.(i)}
              className="group block w-full text-left transition-transform duration-300 hover:translate-x-1"
            >
              <span className="flex items-baseline gap-3">
                <span className="w-7 shrink-0 text-[0.8rem] tracking-[0.2em] text-[#6a6aa6]/85">
                  {numerals[i]}
                </span>
                <span className="text-[1.12rem] italic transition-colors duration-300 group-hover:text-[#3e4276] md:text-[1.24rem]">
                  {essay.title}
                </span>
                <span aria-hidden className="book-leader" />
                <span aria-hidden className="text-[0.95rem] text-[#6a6aa6]/70 transition-colors duration-300 group-hover:text-[#3e4276]">
                  ❧
                </span>
              </span>
              <span className="mt-1 block pl-10 text-[0.88rem] italic leading-snug text-[#3a3550]/65 md:text-[0.96rem]">
                {essay.opening}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-12 text-center text-[0.84rem] italic text-[#3a3550]/55">
        Choose a chapter to turn to it.
      </p>
    </div>
  );
}

export default function Writing() {
  const [open, setOpen] = useState<number | null>(null);
  const [turning, setTurning] = useState<"open" | "close" | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () =>
    bookRef.current?.closest("[data-section]")?.scrollIntoView({ behavior: "smooth" });

  const openEssay = (index: number) => {
    if (turning) return;
    setOpen(index);
    setTurning("open");
    scrollToTop();
  };

  const closeEssay = () => {
    if (turning) return;
    setTurning("close");
    scrollToTop();
  };

  const finishTurn = () => {
    if (turning === "close") setOpen(null);
    setTurning(null);
  };

  const essay = open === null ? null : essays[open];

  return (
    <>
      <PageTitle as="h2">Writing</PageTitle>
      <div ref={bookRef} className="book mt-4 px-1 pb-4 text-left md:mt-5">
        {essay === null ? (
          <Contents onOpen={openEssay} />
        ) : (
          <>
            <article
              className={`book-sheet book-essay ${
                turning === "open" ? "page-under-in" : turning === "close" ? "page-under-out" : ""
              }`}
            >
              <button
                type="button"
                onClick={closeEssay}
                aria-label="Back to contents"
                title="Back to contents"
                className="book-ribbon"
              />
              <h2 data-chapter={numerals[open ?? 0]}>{essay.title}</h2>
              {essay.body}
              <button
                type="button"
                onClick={closeEssay}
                className="mx-auto mt-10 block text-[0.78rem] italic tracking-wide text-[#3a3550]/65 transition-colors duration-300 hover:text-[#3e4276]"
              >
                ← back to contents
              </button>
            </article>
            {turning && (
              <div className="pointer-events-none absolute inset-x-1 top-0 [perspective:1800px]">
                <Contents
                  className={turning === "open" ? "page-turn-out" : "page-turn-in"}
                  onAnimationEnd={finishTurn}
                />
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

import PagePanel from "@/components/PagePanel";
import PageTitle from "@/components/PageTitle";
import Bookshelf, { type ShelfBook } from "@/components/Bookshelf";
import FilmPosters, { type Film } from "@/components/FilmPosters";
import { ChocolateBarIcon, MusicNoteIcon, ShootingStarIcon, SunIcon } from "@/components/posterIcons";

const books: ShelfBook[] = [
  { title: "The Fault in Our Stars", author: "John Green", year: "2012", form: "Novel", pages: 313, height: 248, color: "#a3a7e8", ink: "#23244a" },
  { title: "Frankenstein", author: "Mary Shelley", year: "1818", form: "Novel", pages: 280, height: 254, color: "#2b2a45", ink: "#d4d6ff" },
  { title: "Metamorphosis", author: "Franz Kafka", year: "1915", form: "Novella", pages: 70, height: 214, color: "#3d3f73", ink: "#e9e6ff" },
  { title: "On Dumpster Diving", author: "Lars Eighner", year: "1991", form: "Essay", pages: 20, height: 204, color: "#d6b46a", ink: "#2b2440" },
  { title: "A Long Way Gone", author: "Ishmael Beah", year: "2007", form: "Memoir", pages: 230, height: 240, color: "#8a6fa8", ink: "#fbf6ff" },
  { title: "Politics and the English Language", spineTitle: "Politics & the English Language", author: "George Orwell", year: "1946", form: "Essay", pages: 20, height: 200, color: "#46628f", ink: "#eef1ff" },
  { title: "E Unibus Pluram: Television and U.S. Fiction", spineTitle: "E Unibus Pluram", author: "David Foster Wallace", year: "1993", form: "Essay", pages: 60, height: 206, color: "#e8dcc8", ink: "#3a3550" },
  { title: "The Trial", author: "Franz Kafka", year: "1925", form: "Novel", pages: 255, height: 236, color: "#5e7b74", ink: "#eef3ee" },
  { title: "Geometry of Grief: Reflections on Mathematics, Loss, and Life", spineTitle: "Geometry of Grief", author: "Michael Frame", year: "2021", form: "Nonfiction", pages: 240, height: 244, color: "#a3a7e8", ink: "#23244a" },
  { title: "Society of the Spectacle", author: "Guy Debord", year: "1967", form: "Theory", pages: 154, height: 220, color: "#2b2a45", ink: "#d4d6ff" },
  { title: "The Origin of the Family, Private Property, and the State", spineTitle: "Origin of the Family", author: "Friedrich Engels", year: "1884", form: "Treatise", pages: 200, height: 228, color: "#6b3a5b", ink: "#f6e8f0" },
  { title: "Cute, Quaint, Hungry, and Romantic: The Aesthetics of Consumerism", spineTitle: "Cute, Quaint, Hungry & Romantic", author: "Daniel Harris", year: "2000", form: "Essays", pages: 288, height: 250, color: "#c98f9e", ink: "#2a1f33" },
  { title: "Welcome to the Monkey House", author: "Kurt Vonnegut", year: "1968", form: "Stories", pages: 330, height: 238, color: "#d6b46a", ink: "#2b2440" },
  { title: "The Theory of the Leisure Class", spineTitle: "Theory of the Leisure Class", author: "Thorstein Veblen", year: "1899", form: "Treatise", pages: 400, height: 258, color: "#3d3f73", ink: "#e9e6ff" },
  { title: "Eichmann in Jerusalem: A Report on the Banality of Evil", spineTitle: "Eichmann in Jerusalem", author: "Hannah Arendt", year: "1963", form: "Report", pages: 312, height: 252, color: "#5e7b74", ink: "#eef3ee" },
];

const films: Film[] = [
  { title: "Good Will Hunting", director: "Gus Van Sant", year: "1997", motif: "∑", from: "#46628f", to: "#23244a", ink: "#eef1ff" },
  { title: "The Theory of Everything", director: "James Marsh", year: "2014", motif: <ShootingStarIcon />, from: "#2b2a45", to: "#0f0e1f", ink: "#d4d6ff" },
  { title: "Eternal Sunshine of the Spotless Mind", director: "Michel Gondry", year: "2004", motif: <SunIcon />, from: "#a3a7e8", to: "#c98f9e", ink: "#23244a" },
  { title: "Forrest Gump", director: "Robert Zemeckis", year: "1994", motif: <ChocolateBarIcon />, from: "#e8dcc8", to: "#d6b46a", ink: "#3a3550" },
  { title: "The Trial of the Chicago 7", director: "Aaron Sorkin", year: "2020", motif: "§", from: "#6b3a5b", to: "#2b1d33", ink: "#f6e8f0" },
  { title: "Once Upon a Time in Hollywood", director: "Quentin Tarantino", year: "2019", motif: "★", from: "#d6b46a", to: "#c98f9e", ink: "#2b2440" },
  { title: "The Perks of Being a Wallflower", director: "Stephen Chbosky", year: "2012", motif: "∞", from: "#8a6fa8", to: "#3d3f73", ink: "#fbf6ff" },
  { title: "Manchester by the Sea", director: "Kenneth Lonergan", year: "2016", motif: "≈", from: "#5e7b74", to: "#2e3f4a", ink: "#eef3ee" },
  { title: "Dead Poets Society", director: "Peter Weir", year: "1989", motif: <MusicNoteIcon />, from: "#3d3f73", to: "#1c1b33", ink: "#e9e6ff" },
];

const bodyClass = "text-[0.94rem] leading-snug md:text-[1.04rem] md:leading-relaxed";
const sectionClass = "mt-6 mb-3 text-[1.2rem] font-normal tracking-wide md:text-[1.3rem]";

export default function Recs() {
  return (
    <PagePanel header={<PageTitle>Recommendations</PageTitle>}>
      <div className="mt-2 pb-10 text-left md:mt-3">
        <p className={bodyClass}>
          Media that has meaningfully impacted the way I view the world.
        </p>

        <h2 className={sectionClass}>Literature</h2>
        <Bookshelf books={books} />
        <p className="mt-3 text-center text-[0.78rem] italic text-[#34304d]/60 md:text-[0.82rem]">
          Click a book to pull it off the shelf, and again to flip it over.
        </p>

        <h2 className={sectionClass}>Film</h2>
        <FilmPosters films={films} />
      </div>
    </PagePanel>
  );
}

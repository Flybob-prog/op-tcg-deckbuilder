import Link from "next/link";
import ColourGuide from "@/components/ColourGuide";

export const metadata = {
  title: "Moo-Fly Deck Builder | One Piece Card Game",
  description:
    "New to the One Piece Card Game? A quick introduction to how it plays, the six card colours, and a free deck builder from Moo-Fly.",
};

const BASICS = [
  {
    title: "Pick a Leader",
    text: "Your Leader sets your deck's colour and your starting Life. Every other card in your deck must share at least one colour with it.",
  },
  {
    title: "Build 50 cards",
    text: "Characters, Events and Stages make up a 50-card deck, with up to 4 copies of each card. You also have 10 DON!! cards, kept separate.",
  },
  {
    title: "Spend DON!!",
    text: "DON!! is your energy. You gain 2 each turn and use them to play cards, or attach them to your Leader and Characters to give +1000 power.",
  },
  {
    title: "Take their Life",
    text: "Attack your opponent's Leader to take their Life cards. Land one more hit once their Life is gone and you win the game.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-4 py-10">
      <section className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-moo-oxblood dark:text-moo-gold">
          Welcome aboard
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">
          The One Piece Card Game, made simple
        </h1>
        <p className="max-w-3xl text-lg text-neutral-700 dark:text-neutral-300">
          The One Piece Card Game is a two-player trading card game from
          Bandai, based on the One Piece anime and manga. You choose a Leader
          from the story, build a deck around them, and battle to knock out
          your opponent&apos;s Life before they get yours. Games are quick,
          usually 20 to 30 minutes, and easy to pick up.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/deck-builder"
            className="rounded-md bg-moo-navy px-4 py-2 font-medium text-moo-parchment hover:bg-moo-deep dark:bg-moo-gold dark:text-moo-deep dark:hover:bg-moo-sandy"
          >
            Build a deck
          </Link>
          <Link
            href="/cards"
            className="rounded-md border border-moo-navy px-4 py-2 font-medium text-moo-navy hover:bg-moo-parchment dark:border-moo-gold dark:text-moo-gold dark:hover:bg-moo-navy"
          >
            Browse every card
          </Link>
        </div>
      </section>

      <section aria-labelledby="basics-heading" className="flex flex-col gap-4">
        <h2 id="basics-heading" className="text-2xl font-semibold">
          How a game works
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BASICS.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-2 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-moo-gold font-semibold text-moo-deep">
                {i + 1}
              </span>
              <h3 className="font-semibold">{step.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="colours-heading" className="flex flex-col gap-4">
        <div>
          <h2 id="colours-heading" className="text-2xl font-semibold">
            The six colours
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400">
            Each colour has its own style of play. Pick one to see a sample
            Leader. Some Leaders are two colours at once, letting you mix the
            styles of both.
          </p>
        </div>
        <ColourGuide />
      </section>

      <section className="flex flex-col items-start gap-3 rounded-lg bg-moo-navy p-6 text-moo-parchment">
        <h2 className="text-2xl font-semibold">Ready to build your first deck?</h2>
        <p className="max-w-2xl text-moo-parchment/80">
          The Deck Builder walks you through it: pick a Leader, then add cards
          that match its colour. It checks the rules for you as you go.
        </p>
        <Link
          href="/deck-builder"
          className="rounded-md bg-moo-gold px-4 py-2 font-medium text-moo-deep hover:bg-moo-sandy"
        >
          Open the Deck Builder
        </Link>
      </section>
    </main>
  );
}

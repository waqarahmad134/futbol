import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { games, type Game } from "@/data/games";
import { BLOG_POSTS } from "@/data/blog";
import {
  SITE_NAME,
  SITE_URL,
  OG_IMAGE,
  SITE_PUBLISHED,
  SITE_MODIFIED,
} from "@/lib/site";

// How to Play hub: every game on one page, with its rules summary and
// links to the game and to the step-by-step blog guides. English only,
// like the blog articles.
export function howToPlayHubMetadata(): Metadata {
  const metaTitle = "How to Play Futbol11 Games: Rules for All 23 Games";
  const metaDesc =
    "How to play every Futbol11 game: Wordle, Grid, Connections, Bingo, Top 10, Goltexto and 17 more. Rules, tips and links to the full guides.";
  return {
    title: { absolute: metaTitle },
    description: metaDesc,
    alternates: { canonical: `${SITE_URL}/how-to-play` },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: `${SITE_URL}/how-to-play`,
      images: [OG_IMAGE],
    },
    twitter: {
      title: metaTitle,
      description: metaDesc,
      images: ["/og-image.webp"],
    },
  };
}

const CATEGORY_ORDER: Game["category"][] = [
  "Trivia",
  "Puzzle",
  "Word",
  "Strategy",
];

const CATEGORY_BLURB: Record<Game["category"], string> = {
  Trivia:
    "Name players, clubs and lineups from clues, facts and career records.",
  Puzzle: "Sort, group and place answers on a grid or a board.",
  Word: "Guess football words and names letter by letter.",
  Strategy: "Plan a chain of connections in as few moves as possible.",
};

export default function HowToPlayHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "How to Play Futbol11 Games",
    url: `${SITE_URL}/how-to-play`,
    description:
      "Rules for all 23 Futbol11 daily football games, with links to each game and to the step-by-step blog guides.",
    datePublished: SITE_PUBLISHED,
    dateModified: SITE_MODIFIED,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    hasPart: games.map((game) => ({
      "@type": "Game",
      name: game.title,
      description: game.description,
      url: `${SITE_URL}/game/${game.slug}/`,
      isAccessibleForFree: true,
      genre: game.category,
    })),
  };

  const guidesByGame: Record<string, string> = {};
  for (const post of BLOG_POSTS) {
    guidesByGame[post.ctaHref] = `/blog/${post.slug}`;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageShell
        title="How to Play Futbol11 Games"
        intro="Every Futbol11 game on one page. Find the game you want, read the rules in seconds, then play it or open the full step-by-step guide. All 23 games are free, need no account, and refresh every day at midnight."
      >
        <h2>Step-by-step guides</h2>
        <p>
          These guides explain the rules in full, with tips that help you win in
          fewer guesses. New guides are added regularly.
        </p>
        <ul>
          {BLOG_POSTS.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              {" - "}
              {post.description}
            </li>
          ))}
        </ul>

        {CATEGORY_ORDER.map((category) => {
          const categoryGames = games.filter((g) => g.category === category);
          if (categoryGames.length === 0) return null;
          return (
            <section key={category}>
              <h2>
                {category} games ({categoryGames.length})
              </h2>
              <p>{CATEGORY_BLURB[category]}</p>
              <div className="space-y-6 not-prose">
                {categoryGames.map((game) => (
                  <article
                    key={game.slug}
                    className="rounded-xl border border-border bg-muted/20 p-5"
                  >
                    <h3 className="font-display text-lg text-foreground">
                      <Link
                        href={`/game/${game.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {game.emoji} {game.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Difficulty: {game.difficulty}
                      {game.isNew ? " - New" : ""}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {game.description}
                    </p>
                    <ol className="text-sm text-muted-foreground mt-3 list-decimal list-inside space-y-1">
                      {game.howToPlay.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p className="mt-3 text-sm">
                      <Link
                        href={`/game/${game.slug}`}
                        className="font-display text-primary hover:underline"
                      >
                        Play {game.title}
                      </Link>
                      {guidesByGame[`/game/${game.slug}`] && (
                        <>
                          {" - "}
                          <Link
                            href={guidesByGame[`/game/${game.slug}`]}
                            className="text-primary hover:underline"
                          >
                            Read the full guide
                          </Link>
                        </>
                      )}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <h2>How daily games work</h2>
        <p>
          Every game refreshes at midnight, and everyone plays the same puzzle
          that day. Your progress is saved in your browser, so you can close the
          page and come back later. Finished games count toward your daily
          score, your streak and the leaderboard, using only a random device ID,
          never your name or email.
        </p>
        <p className="text-sm">Page last updated: December 4, 2026.</p>
      </PageShell>
    </>
  );
}

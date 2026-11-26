import { useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";

import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Clock,
  Crown,
  Flag,
  Gamepad2,
  Globe2,
  Heart,
  Medal,
  MessageCircle,
  Newspaper,
  PlayCircle,
  Shield,
  Star,
  Target,
  Trophy,
  Users,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import IPTECHAd from "../components/advertisement/IPTECHAd";
/* =====================================================
   GOAT DEBATE - DATA
===================================================== */

const players = {
  messi: {
    name: "Lionel Messi",
    nickname: "The Little Magician",
    country: "Argentina",
    number: "10",
    club: "Inter Miami",
    position: "Forward",
    image: "/images/players/messi.jpg",
    born: "24 June 1987",
    height: "1.70 m",
    foot: "Left",
    ballonDor: 8,
    championsLeague: 4,
    worldCup: 1,
    goals: 937,
    assists: 432,
    appearances: 1184,
    description:
      "Lionel Messi is known for his exceptional dribbling, vision, creativity, passing and goal-scoring ability.",
  },
  ronaldo: {
    name: "Cristiano Ronaldo",
    nickname: "The Phenomenon",
    country: "Portugal",
    number: "7",
    club: "Al Nassr",
    position: "Forward",
    image: "/images/players/ronaldo.jpg",
    born: "5 February 1985",
    height: "1.87 m",
    foot: "Right",
    ballonDor: 5,
    championsLeague: 5,
    worldCup: 0,
    goals: 985,
    assists: 260,
    appearances: 1343,
    description:
      "Cristiano Ronaldo is known for his finishing, athleticism, aerial ability, speed and determination.",
  },
};

const comparisonStats = [
  { label: "Ballon d'Or", messi: 8, ronaldo: 5, icon: Award },
  { label: "Champions League", messi: 4, ronaldo: 5, icon: Trophy },
  { label: "World Cups", messi: 1, ronaldo: 0, icon: Globe2 },
  { label: "League titles", messi: 12, ronaldo: 8, icon: Medal },
  { label: "Copa América", messi: 2, ronaldo: 0, icon: Flag },
  { label: "European Championship", messi: 0, ronaldo: 1, icon: Trophy },
  { label: "Nations League", messi: 0, ronaldo: 2, icon: Shield },
  { label: "Club World Cup", messi: 3, ronaldo: 4, icon: Globe2 },
];

const achievements = [
  {
    title: "Ballon d'Or",
    messi: "8 awards",
    ronaldo: "5 awards",
    description: "Football's most famous individual award.",
  },
  {
    title: "FIFA World Cup",
    messi: "Winner - 2022",
    ronaldo: "No title",
    description: "The biggest international football competition.",
  },
  {
    title: "UEFA Champions League",
    messi: "4 titles",
    ronaldo: "5 titles",
    description: "Europe's most prestigious club competition.",
  },
  {
    title: "Continental trophies",
    messi: "2 Copa América",
    ronaldo: "1 Euro, 2 Nations League",
    description: "Major international trophies won with their countries.",
  },
  {
    title: "European Golden Shoe",
    messi: "6 awards",
    ronaldo: "4 awards",
    description: "Awarded to Europe's top league goal scorer.",
  },
];

/* =====================================================
   REUSABLE COMPONENTS
===================================================== */

function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <span className="page-eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function StandardPage({
  children,
  eyebrow,
  title,
  description,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <main className="page-container">
      <PageHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      {children}
    </main>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  to,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  to: string;
}) {
  return (
    <Link to={to} className="feature-card">
      <div className="feature-card-icon">
        <Icon size={25} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="feature-card-link">
        Explore <ArrowRight size={16} />
      </span>
    </Link>
  );
}

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function PlayerImage({
  player,
  className = "",
}: {
  player: "messi" | "ronaldo";
  className?: string;
}) {
  const data = players[player];

  return (
    <img
      className={className}
      src={data.image}
      alt={data.name}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  );
}

/* =====================================================
   HOME PAGE
===================================================== */


export function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--page)] text-[var(--text)]">
      {/* HERO SECTION */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-24">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-yellow-500/10 blur-[100px]" />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-goat-blue/40 bg-goat-blue/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-blue-400">
            <Crown size={15} />
            THE GREATEST FOOTBALL DEBATE
          </span>

          <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            MESSI
            <span className="block py-2 text-goat-gold">VS</span>
            RONALDO
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)] md:text-lg">
            Two legends. Two different journeys. One unforgettable
            football rivalry. Explore their achievements, records
            and unforgettable moments.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/comparison"
              className="goat-button"
            >
              Compare Legends <ArrowRight size={19} />
            </Link>

            <Link
              to="/achievements"
              className="inline-flex items-center justify-center rounded-xl border border-goat-border px-6 py-3 font-semibold transition hover:border-goat-gold hover:text-goat-gold"
            >
              Explore Achievements
            </Link>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-2 gap-4">
            <div className="border-l-2 border-goat-blue pl-4">
              <strong className="block text-3xl font-black">08</strong>
              <span className="text-xs font-semibold tracking-wider text-[var(--muted)]">
                MESSI BALLON D'OR
              </span>
            </div>

            <div className="border-l-2 border-goat-gold pl-4">
              <strong className="block text-3xl font-black">05</strong>
              <span className="text-xs font-semibold tracking-wider text-[var(--muted)]">
                RONALDO BALLON D'OR
              </span>
            </div>
          </div>
        </div>

        {/* PLAYER IMAGE */}
        <div className="relative z-10">
          <div className="relative overflow-hidden rounded-3xl border border-goat-border bg-goat-surface shadow-2xl shadow-blue-950/30">
            <img
              src="/images/players/m_vs_r.jpg"
              alt="Lionel Messi versus Cristiano Ronaldo"
              className="h-[340px] w-full object-cover sm:h-[460px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#080f1d] via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <span className="text-xs font-bold tracking-[0.25em] text-goat-gold">
                THE ETERNAL RIVALRY
              </span>

              <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
                ONE SPORT. TWO ICONS.
              </h2>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 rounded-xl border border-goat-border bg-goat-surface px-5 py-3 shadow-xl sm:-left-6">
            <span className="text-xs text-[var(--muted)]">LEGENDARY</span>
            <strong className="block text-sm text-goat-gold">RIVALRY</strong>
          </div>
        </div>
      </section>

      {/* PLAYER CARDS */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-goat-blue">
            MEET THE LEGENDS
          </span>

          <h2 className="goat-section-title mt-3">
            Two Football Icons
          </h2>

          <p className="mt-3 text-[var(--muted)]">
            Discover the stories behind two extraordinary careers.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {/* MESSI */}
          <div className="goat-card group overflow-hidden p-0">
            <div className="relative h-80 overflow-hidden">
              <img
                src="/images/players/messi.jpg"
                alt="Lionel Messi"
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080f1d] to-transparent" />

              <span className="absolute right-5 top-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-black text-white">
                #10
              </span>

              <div className="absolute bottom-5 left-6">
                <span className="text-xs font-bold tracking-widest text-blue-400">
                  ARGENTINA
                </span>
                <h3 className="text-3xl font-black text-white">
                  LIONEL MESSI
                </h3>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm leading-7 text-[var(--muted)]">
                The Little Magician. Famous for creativity,
                dribbling, vision and extraordinary playmaking.
              </p>

              <div className="my-6 grid grid-cols-3 gap-3 text-center">
                <div>
                  <strong className="block text-2xl font-black">8</strong>
                  <span className="text-xs text-[var(--muted)]">Ballon d'Or</span>
                </div>
                <div>
                  <strong className="block text-2xl font-black">4</strong>
                  <span className="text-xs text-[var(--muted)]">UCL</span>
                </div>
                <div>
                  <strong className="block text-2xl font-black">1</strong>
                  <span className="text-xs text-[var(--muted)]">World Cup</span>
                </div>
              </div>

              <Link
                to="/players/messi"
                className="goat-button w-full"
              >
                Explore Messi <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* RONALDO */}
          <div className="goat-card group overflow-hidden p-0">
            <div className="relative h-80 overflow-hidden">
              <img
                src="/images/players/ronaldo.jpg"
                alt="Cristiano Ronaldo"
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080f1d] to-transparent" />

              <span className="absolute right-5 top-5 rounded-lg bg-goat-gold px-4 py-2 text-sm font-black text-black">
                #7
              </span>

              <div className="absolute bottom-5 left-6">
                <span className="text-xs font-bold tracking-widest text-goat-gold">
                  PORTUGAL
                </span>
                <h3 className="text-3xl font-black text-white">
                  CRISTIANO RONALDO
                </h3>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm leading-7 text-[var(--muted)]">
                Famous for finishing, aerial ability, athleticism,
                determination and incredible goal-scoring.
              </p>

              <div className="my-6 grid grid-cols-3 gap-3 text-center">
                <div>
                  <strong className="block text-2xl font-black">5</strong>
                  <span className="text-xs text-[var(--muted)]">Ballon d'Or</span>
                </div>
                <div>
                  <strong className="block text-2xl font-black">5</strong>
                  <span className="text-xs text-[var(--muted)]">UCL</span>
                </div>
                <div>
                  <strong className="block text-2xl font-black">1</strong>
                  <span className="text-xs text-[var(--muted)]">Euro</span>
                </div>
              </div>

              <Link
                to="/players/ronaldo"
                className="goat-button w-full"
              >
                Explore Ronaldo <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON PREVIEW */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="goat-card">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold tracking-[0.25em] text-goat-blue">
              HEAD TO HEAD
            </span>
            <h2 className="goat-section-title mt-3">
              The Numbers Matter
            </h2>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Compare some of their major achievements.
            </p>
          </div>

          <div className="space-y-7">
            {[
              { label: "Ballon d'Or", messi: 8, ronaldo: 5 },
              { label: "Champions League", messi: 4, ronaldo: 5 },
              { label: "World Cups", messi: 1, ronaldo: 0 },
            ].map((stat) => (
              <div key={stat.label}>
                <h3 className="mb-3 text-center text-sm font-bold text-[var(--muted)]">
                  {stat.label}
                </h3>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <strong className="text-left text-2xl font-black text-blue-400">
                    {stat.messi}
                  </strong>

                  <span className="text-xs font-black tracking-widest text-[var(--muted)]">
                    VS
                  </span>

                  <strong className="text-right text-2xl font-black text-goat-gold">
                    {stat.ronaldo}
                  </strong>
                </div>

                <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-goat-border">
                  <div
                    className="bg-blue-600"
                    style={{
                      width: `${(stat.messi / (stat.messi + stat.ronaldo || 1)) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-goat-gold"
                    style={{
                      width: `${(stat.ronaldo / (stat.messi + stat.ronaldo || 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link to="/comparison" className="goat-button">
              Full Comparison <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SPONSORED: IPTECH */}
      <IPTECHAd />

      {/* EXPLORE FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-goat-blue">
            EXPLORE THE PLATFORM
          </span>
          <h2 className="goat-section-title mt-3">
            Discover GOAT DEBATE
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Achievements",
              description: "Explore trophies and individual awards.",
              icon: Trophy,
              to: "/achievements",
            },
            {
              title: "Statistics",
              description: "Discover career numbers and records.",
              icon: ChartNoAxesCombined,
              to: "/statistics",
            },
            {
              title: "Match Center",
              description: "Explore fixtures and football information.",
              icon: CalendarDays,
              to: "/match-center",
            },
            {
              title: "Football News",
              description: "Stay informed about football developments.",
              icon: Newspaper,
              to: "/news",
            },
            {
              title: "Fan Zone",
              description: "Join the football conversation.",
              icon: Users,
              to: "/fan-zone",
            },
            {
              title: "Quiz & Challenges",
              description: "Test your football knowledge.",
              icon: Gamepad2,
              to: "/quiz",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.to}
                className="goat-card group"
              >
                <Icon
                  size={30}
                  className="mb-5 text-goat-blue transition group-hover:text-goat-gold"
                />

                <h3 className="text-lg font-bold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {item.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-400">
                  Explore <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-goat-blue/30 bg-gradient-to-br from-blue-950 via-goat-surface to-goat-surface p-8 text-center sm:p-14">
          <Crown className="mx-auto mb-5 text-goat-gold" size={38} />

          <span className="text-xs font-bold tracking-[0.25em] text-blue-400">
            THE DEBATE CONTINUES
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black text-white sm:text-5xl">
            Who Is Your Greatest of All Time?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Explore the facts, discover the records and make
            your own decision.
          </p>

          <Link
            to="/comparison"
            className="goat-button mt-8"
          >
            Start Exploring <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}

/* =====================================================
   PLAYER PROFILE PAGE
===================================================== */

export function PlayerProfile() {
  const { playerId, player } = useParams();
  const key = (playerId || player || "messi").toLowerCase();
  const selected = key.includes("ronaldo") ? "ronaldo" : "messi";
  const data = players[selected];

  return (
    <StandardPage
      eyebrow="LEGEND PROFILE"
      title={data.name}
      description={data.description}
    >
      <section className={`profile-hero profile-${selected}`}>
        <div className="profile-image-area">
          <PlayerImage player={selected} />
        </div>

        <div className="profile-information">
          <span className="profile-nickname">{data.nickname}</span>
          <h2>{data.name}</h2>
          <p>{data.country} · {data.club}</p>

          <div className="profile-shirt-number">
            {data.number}
          </div>

          <div className="profile-details">
            <div>
              <span>Position</span>
              <strong>{data.position}</strong>
            </div>
            <div>
              <span>Date of birth</span>
              <strong>{data.born}</strong>
            </div>
            <div>
              <span>Height</span>
              <strong>{data.height}</strong>
            </div>
            <div>
              <span>Preferred foot</span>
              <strong>{data.foot}</strong>
            </div>
          </div>
        </div>
      </section>

      <SectionTitle title="Career Highlights" />

      <div className="stat-card-grid">
        <StatCard label="Ballon d'Or" value={data.ballonDor} />
        <StatCard label="Champions League" value={data.championsLeague} />
        <StatCard label="Career Goals" value={data.goals} />
        <StatCard label="Appearances" value={data.appearances} />
      </div>

      <div className="profile-navigation">
        <Link to={selected === "messi" ? "/ronaldo" : "/messi"}>
          Explore {selected === "messi" ? "Cristiano Ronaldo" : "Lionel Messi"}
          <ArrowRight size={17} />
        </Link>
        <Link to="/comparison">
          Compare both players <ChevronRight size={17} />
        </Link>
      </div>
    </StandardPage>
  );
}

/* =====================================================
   STAT CARD
===================================================== */

function StatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

/* =====================================================
   COMPARISON PAGE
===================================================== */

export function Comparison() {
  return (
    <StandardPage
      eyebrow="HEAD TO HEAD"
      title="Messi vs Ronaldo"
      description="A detailed comparison of two of football's greatest legends."
    >
      <section className="comparison-hero">
        <div className="comparison-player comparison-messi">
          <PlayerImage player="messi" />
          <div className="comparison-player-info">
            <span>ARGENTINA · NO. 10</span>
            <h2>LIONEL MESSI</h2>
            <p>The Little Magician</p>
            <Link to="/messi" className="comparison-profile-link">
              View Profile <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="comparison-vs">VS</div>

        <div className="comparison-player comparison-ronaldo">
          <PlayerImage player="ronaldo" />
          <div className="comparison-player-info">
            <span>PORTUGAL · NO. 7</span>
            <h2>CRISTIANO RONALDO</h2>
            <p>The Phenomenon</p>
            <Link to="/ronaldo" className="comparison-profile-link">
              View Profile <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="comparison-section">
        <SectionTitle
          title="Career Overview"
          description="A snapshot of their senior career statistics."
        />

        <div className="comparison-table">
          <div className="comparison-table-header">
            <span>LIONEL MESSI</span>
            <span>STATISTIC</span>
            <span>CRISTIANO RONALDO</span>
          </div>

          {[
            ["937", "Career Goals", "985"],
            ["432", "Assists", "260"],
            ["1,184", "Appearances", "1,343"],
            ["62", "Hat-tricks", "67"],
            ["8", "Ballon d'Or", "5"],
            ["4", "Champions League", "5"],
          ].map((item) => (
            <div className="comparison-table-row" key={item[1]}>
              <strong>{item[0]}</strong>
              <span>{item[1]}</span>
              <strong>{item[2]}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="comparison-section">
        <SectionTitle
          title="Trophy Comparison"
          description="Major team trophies won during their careers."
        />

        <div className="comparison-stat-grid">
          {comparisonStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="comparison-stat-card" key={stat.label}>
                <Icon size={25} />
                <h3>{stat.label}</h3>

                <div className="comparison-stat-values">
                  <strong>{stat.messi}</strong>
                  <span>VS</span>
                  <strong>{stat.ronaldo}</strong>
                </div>

                <div className="comparison-stat-labels">
                  <span>Messi</span>
                  <span>Ronaldo</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="achievement-comparison">
        <SectionTitle title="Major Achievements" />

        {achievements.map((item) => (
          <div className="achievement-comparison-row" key={item.title}>
            <div className="achievement-side">
              <strong>{item.messi}</strong>
              <span>Messi</span>
            </div>

            <div className="achievement-center">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>

            <div className="achievement-side">
              <strong>{item.ronaldo}</strong>
              <span>Ronaldo</span>
            </div>
          </div>
        ))}
      </section>

      <div className="comparison-stat-notice">
        <Shield size={22} />
        <div>
          <strong>Statistics and counting methodology</strong>
          <p>
            Career totals are snapshots and may change. Trophy totals
            can differ between sources because some competitions use
            different counting rules.
          </p>
        </div>
      </div>

      <section className="comparison-cta">
        <h2>Who is your GOAT?</h2>
        <p>
          Explore the evidence and decide which player deserves
          the title of Greatest of All Time.
        </p>
        <Link to="/quiz-challenges" className="primary-button">
          Take the GOAT Quiz <ArrowRight size={18} />
        </Link>
      </section>
    </StandardPage>
  );
}

/* =====================================================
   ACHIEVEMENTS PAGE
===================================================== */

export function Achievements() {
  const awards = [
    {
      title: "Ballon d'Or",
      messi: "8",
      ronaldo: "5",
      detail: "The most prestigious individual football award.",
    },
    {
      title: "UEFA Champions League",
      messi: "4",
      ronaldo: "5",
      detail: "European club football's biggest competition.",
    },
    {
      title: "FIFA World Cup",
      messi: "1",
      ronaldo: "0",
      detail: "The biggest international football trophy.",
    },
    {
      title: "European Golden Shoe",
      messi: "6",
      ronaldo: "4",
      detail: "Award for Europe's top league goal scorer.",
    },
  ];

  return (
    <StandardPage
      eyebrow="TROPHY ROOM"
      title="Achievements & Awards"
      description="Explore the most important trophies and individual awards won by both players."
    >
      <div className="achievement-feature">
        <div>
          <Crown size={35} />
          <h2>Two Extraordinary Careers</h2>
          <p>
            From domestic leagues to international competitions,
            both players have achieved remarkable success.
          </p>
        </div>
      </div>

      <SectionTitle title="Individual Awards" />

      <div className="achievement-card-grid">
        <div className="achievement-player-card">
          <PlayerImage player="messi" />
          <h3>Lionel Messi</h3>
          <strong>8 Ballon d'Or</strong>
          <p>2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023</p>
        </div>

        <div className="achievement-player-card">
          <PlayerImage player="ronaldo" />
          <h3>Cristiano Ronaldo</h3>
          <strong>5 Ballon d'Or</strong>
          <p>2008, 2013, 2014, 2016, 2017</p>
        </div>
      </div>

      <SectionTitle title="Major Trophy Comparison" />

      <div className="achievement-list">
        {awards.map((award) => (
          <div className="achievement-list-item" key={award.title}>
            <div>
              <h3>{award.title}</h3>
              <p>{award.detail}</p>
            </div>

            <strong>{award.messi}</strong>
            <span>VS</span>
            <strong>{award.ronaldo}</strong>
          </div>
        ))}
      </div>

      <div className="achievement-note">
        <CheckCircle2 size={20} />
        <p>
          These are selected major honours, not a complete count
          of every team or individual award.
        </p>
      </div>
    </StandardPage>
  );
}

/* =====================================================
   STATISTICS PAGE
===================================================== */

export function Statistics() {
  const stats = [
    { title: "Career Goals", messi: 937, ronaldo: 985 },
    { title: "Assists", messi: 432, ronaldo: 260 },
    { title: "Appearances", messi: 1184, ronaldo: 1343 },
    { title: "Hat-tricks", messi: 62, ronaldo: 67 },
    { title: "Ballon d'Or", messi: 8, ronaldo: 5 },
    { title: "Champions League titles", messi: 4, ronaldo: 5 },
  ];

  return (
    <StandardPage
      eyebrow="DATA CENTER"
      title="Football Statistics"
      description="Explore career numbers, records and performance comparisons."
    >
      <div className="statistics-intro">
        <BarChart3 size={35} />
        <div>
          <h2>The Numbers Behind the Debate</h2>
          <p>
            Compare goals, assists, appearances and major achievements.
          </p>
        </div>
      </div>

      <div className="statistics-grid">
        {stats.map((stat) => (
          <div className="statistics-card" key={stat.title}>
            <h3>{stat.title}</h3>

            <div className="statistics-values">
              <div>
                <span>MESSI</span>
                <strong>{stat.messi.toLocaleString()}</strong>
              </div>

              <span className="statistics-vs">VS</span>

              <div>
                <span>RONALDO</span>
                <strong>{stat.ronaldo.toLocaleString()}</strong>
              </div>
            </div>

            <div className="statistics-bars">
              <div
                className="statistics-bar messi-bar"
                style={{
                  width: `${(stat.messi / Math.max(stat.messi, stat.ronaldo)) * 100}%`,
                }}
              />
              <div
                className="statistics-bar ronaldo-bar"
                style={{
                  width: `${(stat.ronaldo / Math.max(stat.messi, stat.ronaldo)) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="statistics-disclaimer">
        <Clock size={20} />
        <p>
          Career totals are snapshots, not permanent figures. Assists
          and some other statistics may vary between data providers.
          Last reviewed: 11 November 2026.
        </p>
      </div>
    </StandardPage>
  );
}

/* =====================================================
   MATCH CENTER PAGE
===================================================== */

export function MatchCenter() {
  return (
    <StandardPage
      eyebrow="FOOTBALL CENTER"
      title="Match Center"
      description="Follow football fixtures, results and important match information."
    >
      <div className="match-center-banner">
        <CircleDot size={35} />
        <div>
          <h2>Football Match Center</h2>
          <p>
            A dedicated place for fixtures, results and match updates.
          </p>
        </div>
      </div>

      <div className="feature-grid">
        <FeatureCard
          icon={CalendarDays}
          title="Fixtures"
          description="Explore upcoming football matches."
          to="/match-center"
        />

        <FeatureCard
          icon={Activity}
          title="Results"
          description="Explore completed match results."
          to="/match-center"
        />

        <FeatureCard
          icon={Trophy}
          title="Competitions"
          description="Discover major football competitions."
          to="/match-center"
        />
      </div>

      <div className="match-center-notice">
        <Shield size={20} />
        <p>
          Live scores will be displayed after a verified football
          data source is connected. This page does not invent live
          results.
        </p>
      </div>
    </StandardPage>
  );
}

/* =====================================================
   NEWS PAGE
===================================================== */

export function News() {
  const newsItems = [
    {
      category: "MESSI",
      title: "The journey of Lionel Messi",
      description:
        "Explore the career milestones that made Messi one of football's most celebrated players.",
      icon: Star,
    },
    {
      category: "RONALDO",
      title: "The records of Cristiano Ronaldo",
      description:
        "Discover the achievements and records from Ronaldo's remarkable career.",
      icon: Trophy,
    },
    {
      category: "FOOTBALL",
      title: "The history of the GOAT debate",
      description:
        "Understand how two players shaped a generation of football fans.",
      icon: Newspaper,
    },
  ];

  return (
    <StandardPage
      eyebrow="LATEST STORIES"
      title="Football News"
      description="Discover stories, records and important moments from football."
    >
      <div className="news-grid">
        {newsItems.map((item) => {
          const Icon = item.icon;

          return (
            <article className="news-card" key={item.title}>
              <div className="news-card-icon">
                <Icon size={32} />
              </div>
              <span>{item.category}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <Link to="/about-us">
                Read more <ArrowRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>

      <div className="news-notice">
        <Newspaper size={20} />
        <p>
          News articles and current headlines can be connected
          to a verified news API in a future development phase.
        </p>
      </div>
    </StandardPage>
  );
}

/* =====================================================
   FAN ZONE PAGE
===================================================== */

export function FanZone() {
  return (
    <StandardPage
      eyebrow="FOOTBALL COMMUNITY"
      title="Fan Zone"
      description="A place for football fans to explore, discuss and celebrate the game."
    >
      <div className="fan-zone-hero">
        <Heart size={42} />
        <h2>Football Unites Us</h2>
        <p>
          Whether you support Messi or Ronaldo, celebrate the
          passion and history of football.
        </p>
      </div>

      <div className="feature-grid">
        <FeatureCard
          icon={MessageCircle}
          title="Fan Discussions"
          description="Share opinions and discuss football topics."
          to="/fan-zone"
        />

        <FeatureCard
          icon={Gamepad2}
          title="Football Challenges"
          description="Test your football knowledge."
          to="/quiz-challenges"
        />

        <FeatureCard
          icon={PlayCircle}
          title="Memorable Moments"
          description="Explore iconic moments from both careers."
          to="/videos-highlights"
        />
      </div>
    </StandardPage>
  );
}

/* =====================================================
   QUIZ & CHALLENGES PAGE
===================================================== */

export function QuizChallenges() {
  const questions = [
    {
      question: "How many Ballon d'Or awards has Messi won?",
      options: ["5", "6", "8", "7"],
      answer: "8",
      explanation: "Lionel Messi has won 8 Ballon d'Or awards.",
    },
    {
      question: "How many Champions League titles has Ronaldo won?",
      options: ["3", "4", "5", "6"],
      answer: "5",
      explanation: "Cristiano Ronaldo has won 5 Champions League titles.",
    },
    {
      question: "Which country does Lionel Messi represent?",
      options: ["Brazil", "Portugal", "Argentina", "Spain"],
      answer: "Argentina",
      explanation: "Messi represents Argentina.",
    },
    {
      question: "Which country does Cristiano Ronaldo represent?",
      options: ["Portugal", "France", "Argentina", "Italy"],
      answer: "Portugal",
      explanation: "Ronaldo represents Portugal.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  function chooseAnswer(option: string) {
    if (selected || finished) return;

    setSelected(option);

    if (option === question.answer) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrent((previous) => previous + 1);
    setSelected("");
  }

  function restartQuiz() {
    setCurrent(0);
    setScore(0);
    setSelected("");
    setFinished(false);
  }

  return (
    <StandardPage
      eyebrow="TEST YOUR KNOWLEDGE"
      title="Quiz & Challenges"
      description="How much do you know about Messi, Ronaldo and football history?"
    >
      <div className="quiz-container">
        {!finished ? (
          <>
            <div className="quiz-progress">
              <span>
                Question {current + 1} of {questions.length}
              </span>
              <strong>Score: {score}</strong>
            </div>

            <div className="quiz-progress-track">
              <div
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2>{question.question}</h2>

            <div className="quiz-options">
              {question.options.map((option) => {
                let className = "quiz-option";

                if (selected && option === question.answer) {
                  className += " correct";
                } else if (selected === option) {
                  className += " incorrect";
                }

                return (
                  <button
                    type="button"
                    className={className}
                    key={option}
                    onClick={() => chooseAnswer(option)}
                    disabled={Boolean(selected)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {selected && (
              <div className="quiz-feedback">
                <p>{question.explanation}</p>
                <button
                  type="button"
                  className="primary-button"
                  onClick={nextQuestion}
                >
                  {current === questions.length - 1
                    ? "See Results"
                    : "Next Question"}
                  <ArrowRight size={17} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="quiz-result">
            <Trophy size={48} />
            <h2>Quiz Completed!</h2>
            <strong>
              {score} / {questions.length}
            </strong>
            <p>
              {score === questions.length
                ? "Excellent! You know your football history."
                : "Good effort! Keep learning about football."}
            </p>
            <button
              type="button"
              className="primary-button"
              onClick={restartQuiz}
            >
              Try Again <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </StandardPage>
  );
}

/* =====================================================
   VIDEOS & HIGHLIGHTS PAGE
===================================================== */

export function VideosHighlights() {
  const highlights = [
    {
      title: "Messi's Football Journey",
      description:
        "Explore memorable moments from Lionel Messi's career.",
      player: "messi",
    },
    {
      title: "Ronaldo's Football Journey",
      description:
        "Explore memorable moments from Cristiano Ronaldo's career.",
      player: "ronaldo",
    },
  ];

  return (
    <StandardPage
      eyebrow="FOOTBALL MOMENTS"
      title="Videos & Highlights"
      description="Explore memorable moments from the careers of both legends."
    >
      <div className="highlights-grid">
        {highlights.map((item) => (
          <article className="highlight-card" key={item.player}>
            <div className="highlight-image">
              <PlayerImage player={item.player as "messi" | "ronaldo"} />
              <PlayCircle size={50} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="highlights-notice">
        <PlayCircle size={20} />
        <p>
          Video playback will be added using authorized video sources.
        </p>
      </div>
    </StandardPage>
  );
}

/* =====================================================
   ABOUT US PAGE
===================================================== */

export function AboutUs() {
  return (
    <StandardPage
      eyebrow="ABOUT THE PROJECT"
      title="About GOAT DEBATE"
      description="A football platform built to explore one of the greatest debates in sports history."
    >
      <section className="about-hero">
        <div className="about-logo">
          <Trophy size={48} />
        </div>

        <h2>GOAT DEBATE</h2>
        <p>
          GOAT DEBATE brings together football information,
          achievements, statistics and stories about Lionel Messi
          and Cristiano Ronaldo.
        </p>
      </section>

      <div className="about-grid">
        <div className="about-card">
          <Target size={30} />
          <h3>Our Mission</h3>
          <p>
            To make football information easier to explore and compare.
          </p>
        </div>

        <div className="about-card">
          <BookOpen size={30} />
          <h3>Our Purpose</h3>
          <p>
            To provide an informative platform for football fans.
          </p>
        </div>

        <div className="about-card">
          <Globe2 size={30} />
          <h3>Our Vision</h3>
          <p>
            To grow into a trusted football information platform.
          </p>
        </div>
      </div>

      <div className="about-disclaimer">
        <Shield size={20} />
        <p>
          GOAT DEBATE is an independent fan and information project.
          It is not an official website of Lionel Messi or Cristiano Ronaldo.
        </p>
      </div>
    </StandardPage>
  );
}

/* =====================================================
   NOT FOUND PAGE
===================================================== */

export function NotFound() {
  return (
    <main className="not-found-page">
      <span>404</span>
      <h1>Page Not Found</h1>
      <p>
        The page you are looking for does not exist or may have moved.
      </p>
      <Link to="/" className="primary-button">
        Back to Home <ArrowRight size={18} />
      </Link>
    </main>
  );
}
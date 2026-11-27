import { useState } from 'react';
import { CampImage } from '../components/CampImage';
import {
  CAMP_ACTIVITIES,
  CAMP_INFO,
  CORE_PROGRAMS,
  STRATEGIC_PLAN_2026,
  SUCCESS_MEASURES_2026,
  TRAINING_MODULES,
  type PageId,
} from '../data/campData';

interface ActivitiesPageProps {
  onNavigate: (page: PageId) => void;
}

const CATEGORIES = ['All', 'Adventure', 'Wilderness', 'Retreats'] as const;
const QUARTER_FILTERS = ['all', 'q1', 'q2', 'q3', 'q4'] as const;

export function ActivitiesPage({ onNavigate }: ActivitiesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedQuarter, setSelectedQuarter] = useState<(typeof QUARTER_FILTERS)[number]>('all');

  const filteredActivities =
    selectedCategory === 'All'
      ? CAMP_ACTIVITIES
      : CAMP_ACTIVITIES.filter((item) => item.category === selectedCategory);

  const visibleQuarters =
    selectedQuarter === 'all'
      ? STRATEGIC_PLAN_2026
      : STRATEGIC_PLAN_2026.filter((q) => q.id === selectedQuarter);

  return (
    <div>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <p className="eyebrow rise">Programs, Adventure &amp; 2026 Strategic Plan</p>
          <h1 className="rise rise-1 mt-4 max-w-3xl font-display text-4xl leading-[1.04] tracking-tight text-foreground sm:text-5xl [text-wrap:balance]">
            Building the Foundation: 2026 Camps, Training &amp; School Clubs.
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Led by our {CAMP_INFO.youthLeadersCount} trained youth leaders, Vukani pairs the{' '}
            {CAMP_INFO.flagshipCampDates} Flagship Camp with year-round school clubs, community
            service days, and seven core leadership disciplines.
          </p>
        </div>
      </section>

      {/* Core Programs */}
      <section className="mx-auto max-w-6xl px-6 pt-16 sm:pt-20">
        <p className="eyebrow">Four Core Programs</p>
        <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-3xl">
          Annual rhythm of camps, leadership training, and community service.
        </h2>

        <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PROGRAMS.map((program) => (
            <div key={program.index} className="bg-card p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs tabular-nums text-accent">{program.index}</span>
                <span className="text-xs text-muted-foreground">{program.schedule}</span>
              </div>
              <h3 className="mt-4 font-display text-xl tracking-tight text-foreground">
                {program.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Outdoor Adventure & Wilderness Specialties */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <h2 className="font-display text-2xl tracking-tight text-foreground">
            Wilderness &amp; Adventure Specialties
          </h2>
          <div className="flex items-center gap-1 rounded-md border border-border bg-secondary p-1">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {filteredActivities.map((activity) => (
            <article
              key={activity.id}
              className="flex flex-col overflow-hidden rounded-md border border-border bg-card"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-border">
                <CampImage
                  src={activity.image}
                  alt={activity.imageAlt}
                  fallbackTitle={activity.title}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-8">
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-mono tabular-nums text-accent">{activity.index}</span>
                    <span>{activity.meta}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl tracking-tight text-foreground">
                    {activity.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {activity.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground/90">
                    {activity.details}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('bookings')}
                    className="link-underline text-xs font-medium text-foreground"
                  >
                    Request for your group
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7 Training Disciplines */}
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Training Offered</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
              Seven core competencies mentored by 30 youth leaders.
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
              Alongside outdoor obstacles and retreats, youth camp training covers practical
              facilitation, safety, devotion leading, counselling, and group dynamics.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {TRAINING_MODULES.map((mod) => (
              <div key={mod.index} className="bg-card p-8">
                <span className="font-mono text-xs tabular-nums text-accent">{mod.index}</span>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-foreground">
                  {mod.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{mod.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1-Year Strategic Plan 2026: Building the Foundation */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="flex flex-col gap-6 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">1-Year Strategic Plan 2026</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
              Theme: Building the Foundation
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-md border border-border bg-secondary p-1 self-start lg:self-end">
            {[
              { id: 'all', label: 'All Quarters' },
              { id: 'q1', label: 'Q1 · Setup' },
              { id: 'q2', label: 'Q2 · Flagship' },
              { id: 'q3', label: 'Q3 · Follow-Up' },
              { id: 'q4', label: 'Q4 · Growth' },
            ].map((tab) => {
              const active = selectedQuarter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedQuarter(tab.id as (typeof QUARTER_FILTERS)[number])}
                  className={`min-h-[36px] rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleQuarters.map((q) => (
            <div key={q.id} className="rounded-md border border-border bg-card p-8">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs tabular-nums text-accent">
                  {q.quarter} · {q.phase}
                </span>
                <span className="text-xs text-muted-foreground">{q.period}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl tracking-tight text-foreground">
                {q.summary}
              </h3>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                {q.milestones.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 2026 Success Measures */}
        <div className="mt-12 rounded-md border border-border bg-secondary/40 p-8">
          <p className="eyebrow">2026 Success Measures</p>
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
            {SUCCESS_MEASURES_2026.map((item) => (
              <div key={item.label} className="bg-card p-5">
                <dt className="text-xs text-muted-foreground">{item.label}</dt>
                <dd className="mt-1.5 font-display text-xl tabular-nums text-foreground">
                  {item.metric}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 rounded-md border border-border bg-card p-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-muted-foreground">
              27–29 June 2026 Flagship &amp; Year-Round Gatherings
            </p>
            <h3 className="mt-2 font-display text-2xl tracking-tight text-foreground">
              Register Youth, Book a Retreat, or Sponsor 2026 Logistics
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Vukani Youth Camp welcomes schools, churches, youth (13–25), donors, and community
              partners across Zimbabwe. Reach our coordinators ahead of your preferred dates.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('bookings')}
            className="mt-6 min-h-[44px] shrink-0 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:mt-0 whitespace-nowrap"
          >
            Plan Booking or Sponsorship
          </button>
        </div>
      </section>
    </div>
  );
}

// src/features/home/pages/HomePage.tsx

import { Link } from "react-router";

const eventTypes = [
  {
    title: "Trips",
    description: "Plan destinations, daily activities, transport, and budget.",
  },
  {
    title: "Conferences",
    description: "Organize sessions, speakers, participants, and tasks.",
  },
  {
    title: "Workshops",
    description: "Prepare agenda, materials, guests, and schedule.",
  },
  {
    title: "Birthdays",
    description: "Manage guests, activities, budget, and reminders.",
  },
  {
    title: "Meetups",
    description: "Coordinate location, participants, tasks, and timeline.",
  },
  {
    title: "Personal Plans",
    description: "Structure personal events, routines, and small projects.",
  },
];

const features = [
  {
    title: "Schedule",
    description: "Create a clear timeline with dates, times, and locations.",
  },
  {
    title: "Tasks",
    description: "Track preparation work with priorities and statuses.",
  },
  {
    title: "Participants",
    description: "Manage guests, organizers, speakers, and vendors.",
  },
  {
    title: "Budget",
    description: "Estimate costs, group expenses, and see budget warnings.",
  },
];

export function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-20 lg:flex-row lg:items-center lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Event Planner
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Plan every event in one calm, organized workspace.
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Create trips, workshops, birthdays, conferences, and personal plans
            with schedules, tasks, participants, and budgets in one place.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/events/new"
              className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Create Event
            </Link>

            <Link
              to="/events"
              className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300"
            >
              View Events
            </Link>
          </div>
        </div>

        <div className="flex-1 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl">
          <div className="rounded-2xl bg-slate-950 p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Current event</p>
                <h2 className="text-xl font-semibold">Design Workshop</h2>
              </div>

              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                Planning
              </span>
            </div>

            <div className="space-y-3">
              <DashboardPreviewItem title="Schedule" value="8 items planned" />
              <DashboardPreviewItem title="Tasks" value="12 tasks open" />
              <DashboardPreviewItem title="Participants" value="24 invited" />
              <DashboardPreviewItem title="Budget" value="$1,840 estimated" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Plan different event types</h2>
          <p className="mt-2 text-slate-400">
            One structure that adapts to trips, conferences, workshops, and
            personal plans.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((eventType) => (
            <article
              key={eventType.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <h3 className="text-lg font-semibold">{eventType.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {eventType.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Everything organized by modules
          </h2>
          <p className="mt-2 text-slate-400">
            Keep the event simple at the start, then add more structure when
            planning becomes complex.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl bg-white p-5 text-slate-950"
            >
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-8 text-center">
          <h2 className="text-3xl font-bold">Start with one event.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            Create a draft event, add a few schedule items, then expand it with
            tasks, participants, and budget tracking.
          </p>

          <Link
            to="/events/new"
            className="mt-6 inline-flex rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Create Your First Event
          </Link>
        </div>
      </section>
    </main>
  );
}

function DashboardPreviewItem({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
      <span className="text-slate-300">{title}</span>
      <span className="text-sm text-slate-500">{value}</span>
    </div>
  );
}

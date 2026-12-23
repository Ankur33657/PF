
'use client';

import { useState } from 'react';
import {
  LayoutGrid,
  List,
  Plus,
  Search,
  SlidersHorizontal,
  CalendarDays,
  Target,
  MoreHorizontal,
  ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';
const goals = [
  {
    id: 1,
    title: 'Master Spring Boot',
    description: 'Learn Spring Boot, Security, JPA, Redis and build production-ready backend applications.',
    category: 'Learning',
    progress: 65,
    dueDate: 'Jan 30, 2027',
    tasks: 13,
    completed: 8,
    color: 'blue',
  },
  {
    id: 2,
    title: 'Master Data Structures',
    description: 'Improve problem-solving skills with advanced DSA, graphs and dynamic programming.',
    category: 'Career',
    progress: 40,
    dueDate: 'Feb 15, 2027',
    tasks: 20,
    completed: 8,
    color: 'violet',
  },
  {
    id: 3,
    title: 'Build Progress App',
    description: 'Create a complete goal tracking application using Spring Boot and React.',
    category: 'Personal Project',
    progress: 80,
    dueDate: 'Jan 10, 2027',
    tasks: 15,
    completed: 12,
    color: 'emerald',
  },
];

const colors = {
  blue: 'bg-blue-500',
  violet: 'bg-violet-500',
  emerald: 'bg-emerald-500',
};

const GoalPage = () => {
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');

  const filteredGoals = goals.filter(goal =>
    goal.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen  bg-background  flex flex-col gap-4">

      {/* Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link href="/v1/goal" className="hover:text-primary">
          Goals
        </Link>
        
        <span>/</span>
        <span className="text-foreground font-medium">All Goals</span>
      </div>
        <div>
          
          <h1 className="lg:text-3xl text-xl font-bold tracking-tight">
            My Goals
          </h1>
          <p className=" text-xs md:text-sm text-muted-foreground">
            Track your progress and turn your ambitions into achievements.
          </p>
        </div>

        <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90 active:scale-95">
          <Plus size={18} />
          Create Goal
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
  {[
    { label: 'Total Goals', value: '03', icon: Target },
    { label: 'Completed Tasks', value: '28', icon: ArrowUpRight },
    { label: 'Average Progress', value: '62%', icon: SlidersHorizontal },
  ].map((stat) => (
    <div key={stat.label} className="min-w-0 rounded-xl border border-border bg-card p-3 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-1">
        <p className="text-xs sm:text-sm text-muted-foreground">
          {stat.label}
        </p>
        <stat.icon size={16} className="hidden md:block shrink-0 text-muted-foreground sm:h-[18px] sm:w-[18px]" />
      </div>
      <p className="mt-2 text-xl font-bold sm:mt-3 sm:text-2xl">
        {stat.value}
      </p>
    </div>
  ))}
</div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search goals..."
            className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-muted-foreground">
            {filteredGoals.length} goals
          </span>

          {/* View Switcher */}
          <div className="hidden md:flex items-center rounded-lg border border-border bg-card p-1 ">
            <button
              onClick={() => setView('grid')}
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
              className={`rounded-md p-2 transition ${
                view === 'grid'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              <LayoutGrid size={18} />
            </button>

            <button
              onClick={() => setView('list')}
              aria-label="List view"
              aria-pressed={view === 'list'}
              className={`rounded-md p-2 transition ${
                view === 'list'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className={
        view === 'grid'
          ? 'grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3'
          : 'flex flex-col gap-3'
      }>
        {filteredGoals.map((goal) => (
          <div
            key={goal.id}
            className={`group rounded-xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-md ${
              view === 'grid' ? 'p-5' : 'flex flex-col gap-4 p-4 sm:flex-row sm:items-center'
            }`}
          >
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <div className={`mt-1 h-10 w-10 shrink-0 rounded-xl ${colors[goal.color]} flex items-center justify-center text-white`}>
                <Target size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{goal.title}</h3>
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                    {goal.category}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {goal.description}
                </p>
              </div>
            </div>

            <div className={view === 'grid' ? 'mt-6' : 'w-full sm:w-56'}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-semibold">{goal.progress}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${colors[goal.color]}`}
                  style={{ width: `${goal.progress}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{goal.completed}/{goal.tasks} tasks</span>
                <span className="flex items-center gap-1">
                  <CalendarDays size={13} />
                  {goal.dueDate}
                </span>
              </div>
            </div>

            <button
              aria-label={`More options for ${goal.title}`}
              className="self-end rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground sm:self-center"
            >
              <MoreHorizontal size={20} />
            </button>
          </div>
        ))}

        {filteredGoals.length === 0 && (
          <div className="col-span-full rounded-xl border border-dashed border-border p-12 text-center">
            <Target className="mx-auto mb-3 text-muted-foreground" size={32} />
            <p className="font-medium">No goals found</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try another search or create a new goal.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default GoalPage;

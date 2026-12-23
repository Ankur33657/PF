
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Flag,
  MoreHorizontal,
  Pencil,
  Target,
  ListTodo,
  Check,
  Plus,
  MessageSquare,
} from "lucide-react";

const checklist = [
  { id: 1, title: "Understand Java variables and data types", done: true },
  { id: 2, title: "Learn conditional statements and loops", done: true },
  { id: 3, title: "Practice object-oriented programming", done: true },
  { id: 4, title: "Understand inheritance and polymorphism", done: false },
  { id: 5, title: "Practice exception handling", done: false },
  { id: 6, title: "Solve 10 Java coding problems", done: false },
];

const TaskIdPage = () => {
  const completedTasks = checklist.filter((task) => task.done).length;
  const progress = Math.round(
    (completedTasks / checklist.length) * 100
  );

  return (
    <div className="mx-auto max-w-5xl flex flex-col gap-4">

      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link href="/v1/goal" className="hover:text-primary">
          Goals
        </Link>
        <span>/</span>
        <Link href="/v1/goal/1" className="hover:text-primary">
          Java Backend Developer
        </Link>
        <span>/</span>
        <Link
          href="/v1/goal/1/milestones/1"
          className="hover:text-primary"
        >
          Java Fundamentals
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">Task Details</span>
      </div>

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex flex-col gap-2">
    

          
            <div className=" flex items-center gap-2">
              <span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-600">
                IN PROGRESS
              </span>
              <span className="rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-600">
                HIGH PRIORITY
              </span>
            </div>
             
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Master Java OOP Concepts
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Learn and practice object-oriented programming concepts
              including inheritance, encapsulation, abstraction and
              polymorphism to build a strong Java foundation.
            </p>
          
        </div>

        <button className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium hover:bg-muted">
          <Pencil size={15} />
          Edit Task
        </button>
      </div>

      {/* Task Overview */}
      <div className="grid  gap-4 grid-cols-2">

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays size={16} />
            Start Date
          </div>
          <p className="mt-3 font-semibold">December 11, 2026</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock size={16} />
            Due Date
          </div>
          <p className="mt-3 font-semibold">December 25, 2026</p>
        </div>
        
      </div>

      {/* Progress Section */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6 md:grid-cols-1">
        <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold">Task Progress</h2>
          <span className="text-xl font-bold">{progress}%</span>
        </div>

        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          {completedTasks} of {checklist.length} items completed
        </p>
      </section>

      {/* Checklist */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">Task Checklist</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Break down your task into smaller activities.
            </p>
          </div>

          <button className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted">
            <Plus size={15} />
            Add Item
          </button>
        </div>

        <div className="mt-5 divide-y divide-border">
          {checklist.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 py-4"
            >
              <button
                type="button"
                aria-label={`Mark ${item.title} as ${item.done ? "incomplete" : "complete"}`}
                className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                  item.done
                    ? "border-green-500 bg-green-500 text-white"
                    : "border-muted-foreground/40 hover:border-primary"
                }`}
              >
                {item.done && <Check size={12} />}
              </button>

              <span
                className={`flex-1 text-sm ${
                  item.done
                    ? "text-muted-foreground line-through"
                    : "font-medium"
                }`}
              >
                {item.title}
              </span>

              <button className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted">
                <MoreHorizontal size={18} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Notes */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <MessageSquare size={18} />
          <h2 className="font-semibold">Notes & Learning Resources</h2>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Keep your important notes, learning resources, and references
          related to this task in one place.
        </p>

        <textarea
          placeholder="Write your notes here..."
          rows={4}
          className="mt-4 w-full resize-none rounded-lg border border-border bg-background p-3 text-sm outline-none transition focus:border-primary"
        />

        <div className="mt-3 flex justify-end">
          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
            Save Notes
          </button>
        </div>
      </section>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p className="text-xs text-muted-foreground">
          Stay consistent. Small progress leads to big achievements.
        </p>

        <button className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700">
          <CheckCircle2 size={16} />
          Mark as Completed
        </button>
      </div>

    </div>
  );
};

export default TaskIdPage;

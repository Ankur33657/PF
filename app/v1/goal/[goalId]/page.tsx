"use-client";
import {
    Target,
    Plus,
    CalendarDays,
    CheckCircle2,
    Circle,
    Clock,
    ArrowLeft,
    MoreHorizontal,
    Flag,
    ListTodo,
    ArrowRight,
} from "lucide-react";
import Link from "next/link";

const milestones = [
    {
        id: 1,
        title: "Java Fundamentals",
        description: "Master core Java concepts, OOP, collections and exception handling.",
        progress: 100,
        status: "COMPLETED",
        priority: "HIGH",
        startDate: "Dec 01, 2026",
        dueDate: "Dec 10, 2026",
        tasks: "12/12",
    },
    {
        id: 2,
        title: "Spring Boot Fundamentals",
        description: "Learn dependency injection, REST APIs, JPA and Spring Security.",
        progress: 65,
        status: "IN_PROGRESS",
        priority: "HIGH",
        startDate: "Dec 11, 2026",
        dueDate: "Dec 28, 2026",
        tasks: "8/12",
    },
    {
        id: 3,
        title: "Microservices Architecture",
        description: "Understand service discovery, API gateway and distributed systems.",
        progress: 0,
        status: "PENDING",
        priority: "MEDIUM",
        startDate: "Dec 29, 2026",
        dueDate: "Jan 15, 2027",
        tasks: "0/10",
    },
    {
        id: 4,
        title: "Production Deployment",
        description: "Deploy the application using Docker and cloud infrastructure.",
        progress: 0,
        status: "PENDING",
        priority: "MEDIUM",
        startDate: "Jan 16, 2027",
        dueDate: "Jan 25, 2027",
        tasks: "0/8",
    },
];

const statusStyles = {
    COMPLETED: "bg-green-500/10 text-green-600",
    IN_PROGRESS: "bg-blue-500/10 text-blue-600",
    PENDING: "bg-muted text-muted-foreground",
};

const GoalIdPage = async ({
    params,
}: {
    params: Promise<{ goalId: string }>;
}) => {
    const { goalId } = await params;
    const completed = milestones.filter(
        (m) => m.status === "COMPLETED"
    ).length;

    return (
        <div className="flex flex-col gap-4">

            {/* Header */}
            <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <Link href="/v1/goal" className="hover:text-primary">
                        Goals
                    </Link>
                    <span>/</span>
                    <Link href="/v1/goal/1" className="hover:text-primary">
                        Java Backend Developer
                    </Link>
                 
                
                    <span>/</span>
                    <span className="text-foreground font-medium">Milestones Details</span>
                </div>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>

                        <h1 className=" text-xl md:text-2xl font-bold tracking-tight sm:text-3xl">
                            Become a Java Backend Developer
                        </h1>
                        <p className="text-xs md:text-sm text-muted-foreground">
                            Track your milestones and stay on top of your learning journey.
                        </p>
                    </div>

                    <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                        <Plus size={17} />
                        Add Milestone
                    </button>
                </div>
            </div>

            {/* Goal Overview */}
            <div className=" flex flex-col gap-2 rounded-xl border border-border bg-card p-5 sm:p-6">
                <div className="flex flex-wrap justify-between gap-2">
                    <div>
                        <p className="text-sm text-muted-foreground">Overall Progress</p>
                        <h2 className="mt-1 text-3xl font-bold">42%</h2>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-muted-foreground">Target Completion</p>
                        <p className="mt-1 font-semibold">January 25, 2027</p>
                    </div>
                </div>

                <div className=" h-2.5 overflow-hidden rounded-full bg-muted">
                    <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: "42%" }}
                    />
                </div>

                <div className=" grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {[
                        { label: "Total Milestones", value: milestones.length },
                        { label: "Completed", value: completed },
                        { label: "In Progress", value: 1 },
                        { label: "Pending", value: 2 },
                    ].map((item) => (
                        <div key={item.label}>
                            <p className="text-2xl font-semibold">{item.value}</p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Milestone List Header */}
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-lg font-semibold">Your Milestones</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Break your goal into achievable steps.
                    </p>
                </div>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                    {milestones.length} milestones
                </span>
            </div>

            {/* Milestone Cards */}
            <div className="space-y-4">
                {milestones.map((milestone, index) => (
                    <div
                        key={milestone.id}
                        className="group rounded-xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-sm sm:p-6"
                    >
                        <div className="flex items-start gap-4">

                            <div className="mt-1 shrink-0">
                                {milestone.status === "COMPLETED" ? (
                                    <CheckCircle2 className="text-green-500" size={22} />
                                ) : milestone.status === "IN_PROGRESS" ? (
                                    <Clock className="text-blue-500" size={22} />
                                ) : (
                                    <Circle className="text-muted-foreground" size={22} />
                                )}
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold">{milestone.title}</h3>
                                        <span
                                            className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                                        >
                                            {milestone.status.replace("_", " ")}
                                        </span>
                                    </div>

                                    <button className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted">
                                        <MoreHorizontal size={19} />
                                    </button>
                                </div>

                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {milestone.description}
                                </p>

                                {/* Progress */}
                                <div className="mt-5">
                                    <div className="mb-2 flex items-center justify-between text-xs">
                                        <span className="text-muted-foreground">Progress</span>
                                        <span className="font-semibold">
                                            {milestone.progress}%
                                        </span>
                                    </div>

                                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-primary transition-all"
                                            style={{ width: `${milestone.progress}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <CalendarDays size={14} />
                                            {milestone.dueDate}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <ListTodo size={14} />
                                            {milestone.tasks} Tasks
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Flag size={14} />
                                            {milestone.priority}
                                        </span>
                                    </div>

                                    <Link
                                        href={`/v1/goal/${goalId}/milestones/${milestone.id}`}
                                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                                    >
                                        View Tasks
                                        <ArrowRight size={15} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GoalIdPage;

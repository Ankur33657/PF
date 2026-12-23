
import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import { ThemeToggle } from "./ThemeToggle";

import { Send, Settings, ChevronDown } from "lucide-react";
//develop
const PageHeader = () => {
    return (
        <header className="fixed top-0 left-0 z-50 w-full
            border-b border-border bg-background/95
            px-3 sm:px-5 lg:px-6 py-3 backdrop-blur-lg">

            <div className="flex items-center justify-between gap-2">

                {/* Left Section */}
                <div className="min-w-0">
                    <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                        Your Journey
                    </h1>
                    <p className="mt-0.5 truncate text-xs sm:text-sm text-muted-foreground">
                        Plan better. Stay focused. Make progress.
                    </p>
                </div>

                {/* Right Section */}
                <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">

                    {/* Quick Action */}


                    <ThemeToggle />

                    <button
                        className="flex items-center justify-center gap-2
                            rounded-lg bg-primary px-2.5 sm:px-4 py-2
                            text-sm font-medium text-primary-foreground
                            shadow-sm transition hover:opacity-90 active:scale-95"
                        aria-label="Quick Action"
                    >
                        <Send size={16} />
                        <span className="hidden sm:inline">Message</span>
                    </button>

                    {/* Settings */}
                    <button
                        className="rounded-lg p-2 text-muted-foreground
                            transition hover:bg-accent hover:text-accent-foreground"
                        aria-label="Settings"
                    >
                        <Settings size={19} strokeWidth={1.8} />
                    </button>

                    {/* Divider */}
                    <div className="hidden sm:block h-8 w-px bg-border" />

                    {/* Profile */}
                    <button
                        className="flex items-center gap-2 rounded-lg p-1
                            transition hover:bg-accent"
                        aria-label="User profile"
                    >
                        <Avatar className="h-8 w-8 sm:h-9 sm:w-9">
                            <AvatarImage
                                src="https://github.com/shadcn.png"
                                alt="Profile"
                            />
                            <AvatarFallback>AS</AvatarFallback>
                            <AvatarBadge className="bg-green-500 ring-2 ring-background" />
                        </Avatar>

                        <div className="hidden md:block text-left">
                            <p className="text-sm font-medium text-foreground">
                                Ankur Singh
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Administrator
                            </p>
                        </div>

                        <ChevronDown
                            size={15}
                            className="hidden md:block text-muted-foreground"
                        />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default PageHeader;

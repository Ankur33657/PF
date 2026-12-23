"use client";

import { Home, Target, Wallet, PlusSquare } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
    { name: "Home", path: "/v1/home", icon: Home },
    { name: "Create", path: "/v1/createPost", icon: PlusSquare },
    { name: "Goals", path: "/v1/goal", icon: Target },
    { name: "Expenses", path: "/v1/expenses", icon: Wallet },
];

const NavigationBottomBar = () => {
    const pathname = usePathname();
    const router = useRouter();

    return (
        <nav className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)]
            max-w-[380px] -translate-x-1/2 rounded-2xl border
            border-border bg-card/95 p-2 shadow-lg backdrop-blur-lg">

            <div className="flex items-center justify-around">
                {navItems.map(({ name, path, icon: Icon }) => {
                    const isActive = pathname === path;

                    return (
                        <button
                            key={name}
                            onClick={() => router.push(path)}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex flex-1 flex-col items-center justify-center
                                gap-1 rounded-xl py-2 transition-all duration-200
                                ${
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                }`}
                        >
                            <Icon
                                size={21}
                                strokeWidth={isActive ? 2.5 : 1.8}
                            />

                            <span className={`text-[11px] ${
                                isActive ? "font-semibold" : "font-medium"
                            }`}>
                                {name}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default NavigationBottomBar;
"use client"

import Link from "next/link"

import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
    Briefcase,
    PlusCircle,
    BarChart3,
    PieChart,
    Menu,
    Wallet
} from "lucide-react"

const routes = [
    {
        href: "/jobs",
        label: "My Listings",
        icon: Briefcase,
    },
    {
        href: "/jobs/add",
        label: "Add Job",
        icon: PlusCircle,
    },
    {
        href: "/revenue",
        label: "Revenue",
        icon: BarChart3,
    },
    {
        href: "/stats",
        label: "Market Stats",
        icon: PieChart,
    },
]

export function Navigation() {
    const pathname = usePathname()

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <Wallet className="h-6 w-6" />
                        <span className="hidden font-bold sm:inline-block">
                            FreelanceMgr
                        </span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={cn(
                                    "transition-colors hover:text-foreground/80",
                                    pathname === route.href ? "text-foreground" : "text-foreground/60"
                                )}
                            >
                                {route.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <Sheet>
                    <SheetTrigger asChild>
                        <Button
                            variant="ghost"
                            className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
                        >
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Toggle Menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="pr-0">
                        <Link href="/" className="flex items-center space-x-2 mb-8">
                            <Wallet className="h-6 w-6" />
                            <span className="font-bold">FreelanceMgr</span>
                        </Link>
                        <div className="flex flex-col space-y-4">
                            {routes.map((route) => (
                                <Link
                                    key={route.href}
                                    href={route.href}
                                    className={cn(
                                        "flex items-center space-x-2 text-sm font-medium transition-colors hover:text-foreground/80",
                                        pathname === route.href ? "text-foreground" : "text-foreground/60"
                                    )}
                                >
                                    <route.icon className="h-5 w-5 mr-2" />
                                    {route.label}
                                </Link>
                            ))}
                        </div>
                    </SheetContent>
                </Sheet>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                        {/* Search possibly? */}
                    </div>
                    <nav className="flex items-center">
                        {/* User profile or settings could go here */}
                    </nav>
                </div>
            </div>
        </header>
    )
}

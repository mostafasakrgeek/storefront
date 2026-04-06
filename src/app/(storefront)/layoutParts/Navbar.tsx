import { Menu } from "lucide-react";
import { Button } from "@/shared/ui/button";
import Link from "next/link";
import { fetchHeaderItems } from "./api/Menus";
import type { Menu as MenuType } from "./types";

export async function Navbar() {
    let menus: MenuType[] = [];
    try {
        menus = await fetchHeaderItems();
    } catch (error) {
        console.error("Failed to fetch header menu items:", error);
    }

    const menuItems = menus[0]?.items || [];
    return (
        <nav className="w-full bg-[var(--color-background)] px-4 md:px-8 py-2 overflow-x-auto flex items-center">
            <div className="flex items-center gap-2 md:gap-4">
                <Button className="rounded-none border-none px-0 md:text-base" variant="outline">
                    <Menu className="w-5 h-5" />
                    <span>All</span>
                </Button>

                <div className="flex items-center gap-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.id}
                            href={item.slug}
                            className={`text-[var(--color-primary)] text-sm md:text-base font-normal cursor-pointer whitespace-nowrap capitalize hover:text-[var(--color-primary-dark)] transition-colors`}
                        >
                            {item.title}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
    
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type NavItem = { name: string; link: string };

const NAV_ITEMS: NavItem[] = [
  { name: "Standard Works", link: "/#text" },
  { name: "Audio", link: "/#audio" },
  { name: "TestFlight", link: "/#testflight" },
  { name: "Blog", link: "/blog" },
  { name: "Privacy", link: "/privacy" },
  { name: "Contact", link: "/contact" },
];

const JOIN = { name: "Join the TestFlight", link: "/#testflight" };

const isCurrent = (item: NavItem, pathname: string, hash: string) => {
  if (item.link.startsWith("/#")) {
    if (pathname !== "/") return false;
    return hash === item.link.slice(1);
  }
  return pathname === item.link || pathname.startsWith(`${item.link}/`);
};

interface Navbar17Props {
  className?: string;
}

const Navbar17 = ({ className }: Navbar17Props) => {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const indicatorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const readHash = () => setHash(window.location.hash);
    readHash();
    window.addEventListener("hashchange", readHash);
    window.addEventListener("popstate", readHash);
    return () => {
      window.removeEventListener("hashchange", readHash);
      window.removeEventListener("popstate", readHash);
    };
  }, [pathname]);

  const activeItem =
    NAV_ITEMS.find((item) => isCurrent(item, pathname, hash))?.name ?? "";

  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = document.querySelector(
        `[data-nav-item="${activeItem}"]`,
      ) as HTMLElement | null;

      if (!indicatorRef.current || !menuRef.current) return;
      if (!activeEl) {
        indicatorRef.current.style.width = "0px";
        return;
      }

      const menuRect = menuRef.current.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      indicatorRef.current.style.width = `${itemRect.width}px`;
      indicatorRef.current.style.left = `${itemRect.left - menuRect.left}px`;
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeItem]);

  return (
    <section
      className={cn(
        "sticky top-0 z-40 border-b border-rule bg-background py-4",
        className,
      )}
    >
      <nav className="container mx-auto flex items-center justify-between gap-4 px-6">
        <Link href="/" aria-label="Verses" className="flex shrink-0 items-center">
          <Image
            src="/images/verses-logo.png"
            alt="Verses"
            width={420}
            height={128}
            className="h-8 w-[105px] object-contain object-left"
            style={{ width: "auto", height: "2rem" }}
            priority
          />
        </Link>

        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList
            ref={menuRef}
            className="relative flex items-center gap-6 rounded-4xl px-8 py-3"
          >
            {NAV_ITEMS.map((item) => (
              <NavigationMenuItem key={item.link}>
                <NavigationMenuLink
                  render={<Link href={item.link} />}
                  data-nav-item={item.name}
                  active={activeItem === item.name}
                  onClick={() =>
                    setHash(item.link.startsWith("/#") ? item.link.slice(1) : "")
                  }
                  className={`relative cursor-pointer text-sm font-medium hover:bg-transparent ${
                    activeItem === item.name
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.name}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
            <div
              ref={indicatorRef}
              className="absolute bottom-2 flex h-1 items-center justify-center px-2 transition-all duration-300"
            >
              <div className="bg-foreground h-0.5 w-full rounded-t-none transition-all duration-300" />
            </div>
          </NavigationMenuList>
        </NavigationMenu>

        <MobileNav activeItem={activeItem} onNavigate={setHash} />

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            variant="outline"
            size="sm"
            className="h-10 py-2.5 text-sm font-normal"
            render={<Link href={JOIN.link} />}
            nativeButton={false}
          >
            {JOIN.name}
          </Button>
        </div>
      </nav>
    </section>
  );
};

export { Navbar17 };

const AnimatedHamburger = ({ isOpen }: { isOpen: boolean }) => {
  return (
    <div className="group relative size-full">
      <div className="absolute flex size-full items-center justify-center">
        <Menu
          className={`text-muted-foreground group-hover:text-foreground absolute size-6 transition-all duration-300 ${
            isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
          }`}
        />
        <X
          className={`text-muted-foreground group-hover:text-foreground absolute size-6 transition-all duration-300 ${
            isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
          }`}
        />
      </div>
    </div>
  );
};

const MobileNav = ({
  activeItem,
  onNavigate,
}: {
  activeItem: string;
  onNavigate: (hash: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const follow = (link: string) => {
    setIsOpen(false);
    onNavigate(link.startsWith("/#") ? link.slice(1) : "");
  };

  return (
    <div className="flex h-full items-center lg:hidden">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger render={<Button variant="ghost" size="icon" />}>
          <AnimatedHamburger isOpen={isOpen} />
        </PopoverTrigger>

        <PopoverContent
          align="end"
          className="relative top-4 -right-4 block w-[calc(100vw-32px)] overflow-hidden rounded-xl p-0 sm:top-auto sm:right-auto sm:w-80 lg:hidden"
        >
          <ul className="bg-background text-foreground w-full py-4">
            {NAV_ITEMS.map((navItem) => (
              <li key={navItem.link}>
                <Link
                  href={navItem.link}
                  onClick={() => follow(navItem.link)}
                  className={`flex items-center border-l-[3px] px-6 py-4 text-sm font-medium transition-all duration-75 ${
                    activeItem === navItem.name
                      ? "border-foreground text-foreground"
                      : "text-muted-foreground hover:text-foreground border-transparent"
                  }`}
                >
                  {navItem.name}
                </Link>
              </li>
            ))}
            <li className="flex flex-col px-7 py-2">
              <Button
                variant="outline"
                render={<Link href={JOIN.link} />}
                nativeButton={false}
                onClick={() => follow(JOIN.link)}
              >
                {JOIN.name}
              </Button>
            </li>
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
};

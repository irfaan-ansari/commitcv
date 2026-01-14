"use client";
import React from "react";
import Link from "next/link";
import { navLinks } from "@/lib/site.config";
import { IconMenu, IconX } from "@tabler/icons-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";

const MobileNav = () => {
  const params = useParams();
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<string | null>(null);

  const isActive = (slug: string) => {
    return slug.replace("/", "") === active || (!active && slug === "/");
  };

  React.useEffect(() => {
    if (typeof window !== "undefined") setActive(window.location.hash);
  }, [params]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger>
        {open ? <IconX strokeWidth={1.5} /> : <IconMenu strokeWidth={1.5} />}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        side="bottom"
        sideOffset={18}
        className="w-[calc(var(--available-width)-1.3rem)] sm:w-52 bg-card/80 backdrop-blur-xl"
      >
        <ul className="flex flex-col-gap-1">
          <li>
            {navLinks.map((link) => (
              <Link
                key={link.slug}
                href={link.slug}
                onClick={() => setOpen(false)}
                className={cn(
                  "font-medium py-2 flex hover:underline underline-offset-4 transition ease-out",
                  isActive(link.slug)
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </li>
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default MobileNav;

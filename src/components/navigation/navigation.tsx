import type { LucideIcon } from "lucide-react";
import { House } from "lucide-react";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Link, useMatchRoute } from "@tanstack/react-router";
import { cn } from "#/lib/utils";

interface NavItem {
  to: string
  label: string
  Icon?: LucideIcon
  exact?: boolean
}

interface MainNavProps {
  items: NavItem[]
  className?: string
}

export function Navigation({ items, className }: MainNavProps) {
  const matchRoute = useMatchRoute()

  return (
    <header className={cn("border-b w-full fixed z-50 bg-background", className)}>
      <div className="flex h-14 items-center px-4">
        <NavigationMenu>
          <NavigationMenuList>
            {items.map((item) => {
              const isActive = matchRoute({ to: item.to, fuzzy: !item.exact })
              const LinkIcon = item.Icon

              return (
                <NavigationMenuItem key={item.to}>
                  <Link
                    to={item.to}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      isActive && 'bg-accent text-accent-foreground font-medium',
                    )}
                  >
                    {LinkIcon !== undefined && (<><LinkIcon />&nbsp;</>)}{item.label}
                  </Link>
                </NavigationMenuItem>
              )
            })}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header >
  )
}

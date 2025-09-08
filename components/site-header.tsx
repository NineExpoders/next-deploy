"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Home, Menu, Building2, ShoppingBag, HandCoins, Key, User, Shield, Phone } from "lucide-react"
import { Sheet, SheetContent, SheetHeader as UISheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/properties", label: "Properties", icon: Building2 },
  { href: "/buy", label: "Buy", icon: ShoppingBag },
  { href: "/sell", label: "Sell", icon: HandCoins },
  { href: "/rent", label: "Rent", icon: Key },
  { href: "/agent/dashboard", label: "Agent", icon: User },
  { href: "/admin", label: "Admin", icon: Shield },
  { href: "/contact", label: "Contact", icon: Phone },
]
export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 border-b bg-white navbar-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 p-2 rounded-full">
            <Home className="h-5 w-5 text-white" />
          </div>
          <Link href="/" className="font-semibold text-emerald-700">
            GujaratPlots.in
          </Link>
        </div>

        <nav className="hidden items-center gap-4 md:flex">
          {nav.map((n) => {
            const Icon = n.icon
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "flex items-center gap-1 text-sm text-gray-700 hover:text-emerald-700",
                  pathname === n.href && "text-emerald-700 font-medium",
                )}
              >
                <Icon className="h-4 w-4" />
                {n.label}
              </Link>
            )
          })}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <LocaleSwitch />
          <Button
            asChild
            variant="outline"
            className="border-emerald-600 text-emerald-700 hover:bg-emerald-50 bg-transparent"
          >
            <Link href="/agent/dashboard">Post a Plot</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <MobileMenu pathname={pathname} />
        </div>
      </div>
    </header>
  )
}

function MobileMenu({ pathname }: { pathname: string }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" aria-label="Open menu" className="bg-transparent">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <div className="flex items-center ms-2">
          <div className="bg-orange-500 p-2 rounded-full">
            <Home className="h-5 w-5 text-white" />
          </div>
          <UISheetHeader>
            <SheetTitle className="text-emerald-700">GujaratPlots.in</SheetTitle>
          </UISheetHeader></div>
        <nav className="mt-4 grid gap-2">
          {nav.map((n) => {
            const Icon = n.icon
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                  pathname === n.href
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-gray-700 hover:bg-gray-50"
                )}
              >
                <Icon className="h-4 w-4" />
                {n.label}
              </Link>
            )
          })}
        </nav>
        <div className="mt-6 grid gap-3">
          <LocaleSwitch />
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
            <Link href="/agent/dashboard">Post a Plot</Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}

function LocaleSwitch() {
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    const combo = document.querySelector("select.goog-te-combo") as HTMLSelectElement;

    if (combo) {
      combo.value = "";
      combo.dispatchEvent(new Event("change"));

      setTimeout(() => {
        combo.value = lang;
        combo.dispatchEvent(new Event("change"));
      }, 100);
    }
  };

  return (
    <select
      aria-label="Language"
      className="rounded-md border px-2 py-1 text-sm"
      defaultValue="en"
      onChange={handleLanguageChange}
    >
      <option value="en">English</option>
      <option value="gu">ગુજરાતી</option>
    </select>
  );
}


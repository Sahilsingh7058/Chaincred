import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LogoMark } from "@/components/branding/LogoMark";

const nav = [
  { href: "#outcomes", label: "Outcomes" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#esg", label: "ESG" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 bg-background/80 border-b">      
      <div className="container mx-auto flex items-center justify-between h-16">
        <Link to="/" className="inline-flex items-center gap-2 font-extrabold text-xl tracking-tight">
          <LogoMark className="h-6 w-6" />
          <span>ChainCred</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-muted-foreground hover:text-foreground transition-colors">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link to="/signup">
            <Button variant="glow">Sign up</Button>
          </Link>
        </div>
        <button aria-label="Open menu" className="md:hidden p-2 rounded-md hover:bg-accent" onClick={() => setOpen((v) => !v)}>
          <Menu className="h-5 w-5" />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-background">
          <div className="container py-3 flex flex-col gap-2">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-2 text-foreground/80">
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <ThemeToggle />
              <Link to="/signup" className="flex-1">
                <Button className="w-full" variant="glow">Sign up</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

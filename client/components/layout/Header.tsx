import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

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
          <span className="inline-block h-6 w-6 rounded-md bg-gradient-to-br from-emerald-500 to-cyan-500" />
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
          <a href="#contact">
            <Button variant="outline">Request demo</Button>
          </a>
          <a href="#how-it-works">
            <Button>Get started</Button>
          </a>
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
            <div className="flex gap-2 pt-2">
              <a href="#contact" className="flex-1">
                <Button variant="outline" className="w-full">Request demo</Button>
              </a>
              <a href="#how-it-works" className="flex-1">
                <Button className="w-full">Get started</Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

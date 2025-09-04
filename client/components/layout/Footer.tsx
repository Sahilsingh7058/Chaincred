export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-extrabold text-lg">
            <span className="inline-block h-6 w-6 rounded-md bg-gradient-to-br from-emerald-500 to-cyan-500" />
            ChainCred
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            Privacy-preserving and sustainable supply chain verification platform for end‑to‑end trust.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#features" className="hover:text-foreground">Features</a></li>
            <li><a href="#how-it-works" className="hover:text-foreground">How it works</a></li>
            <li><a href="#esg" className="hover:text-foreground">ESG</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#credentials" className="hover:text-foreground">Credentials</a></li>
            <li><a href="#contact" className="hover:text-foreground">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto py-6 text-xs text-muted-foreground flex items-center justify-between">
          <p>© {new Date().getFullYear()} ChainCred. All rights reserved.</p>
          <p>Built for transparent, low‑carbon supply chains.</p>
        </div>
      </div>
    </footer>
  );
}

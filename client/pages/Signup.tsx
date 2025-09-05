import { Button } from "@/components/ui/button";

export default function Signup() {
  return (
    <section className="container mx-auto py-20 md:py-28">
      <div className="max-w-xl">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Create your ChainCred account</h1>
        <p className="mt-3 text-muted-foreground">Coming soon. This placeholder prevents broken links. Tell me your auth provider preference to wire it up.</p>
        <div className="mt-6 flex gap-3">
          <a href="/">
            <Button variant="outline">Back home</Button>
          </a>
          <a href="#contact">
            <Button variant="glow">Contact us</Button>
          </a>
        </div>
      </div>
    </section>
  );
}

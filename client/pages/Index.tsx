import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ShieldCheck,
  Fingerprint,
  MapPin,
  Cpu,
  Leaf,
  FileCheck2,
  Lock,
  Zap,
  Timer,
  Rocket,
} from "lucide-react";

export default function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 aurora-gradient animate-aurora opacity-70" />
        <div className="container mx-auto py-24 md:py-28">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground mb-4 bg-background/60">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                End‑to‑end trust for supply chains
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                Privacy‑preserving, verifiable, and sustainable supply chains
              </h1>
              <p className="mt-5 text-lg text-muted-foreground max-w-xl">
                ChainCred uses blockchain, DIDs, and zero‑knowledge proofs to verify identities and compliance, track goods in real‑time, and tokenize carbon credits to help you achieve ESG goals.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href="#how-it-works">
                  <Button size="lg" variant="glow" className="px-6">Learn how it works</Button>
                </a>
                <a href="#contact">
                  <Button size="lg" variant="outline" className="px-6">Request a demo</Button>
                </a>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 max-w-lg">
                <Stat label="ZKP‑protected checks" value="99.9%" />
                <Stat label="On‑chain proofs" value="1.2M+" />
                <Stat label="Avg. ETA accuracy" value="< 2 min" />
                <Stat label="CO₂ tracked" value="3.8Mt" />
              </div>
            </div>
            <div className="md:pl-8">
              <Card className="shadow-lg border-0 glow-border bg-gradient-to-br from-background/80 to-background/40 backdrop-blur relative">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl">Shipment ACME‑9284</CardTitle>
                  <p className="text-sm text-muted-foreground">Origin verified via DID + ZKP. Tamper‑evident route tracking active.</p>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid grid-cols-3 gap-3">
                    <InfoPill icon={<Fingerprint className="h-4 w-4 text-emerald-500" />} label="DID Verified" />
                    <InfoPill icon={<ShieldCheck className="h-4 w-4 text-cyan-600" />} label="Compliance" />
                    <InfoPill icon={<Lock className="h-4 w-4 text-emerald-600" />} label="ZK Proof" />
                  </div>
                  <div className="rounded-xl border p-4 bg-background">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <MapPin className="h-4 w-4" /> Last seen: Shenzhen, CN → Singapore
                    </div>
                    <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                      <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-emerald-500 to-cyan-500" />
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground flex items-center gap-4">
                      <span className="inline-flex items-center gap-1"><Timer className="h-3 w-3" /> ETA 18h 24m</span>
                      <span className="inline-flex items-center gap-1"><Leaf className="h-3 w-3" /> CO₂ 0.42 t (offset 100%)</span>
                    </div>
                  </div>
                  <div className="rounded-xl border p-4 bg-background">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">Smart contract automations</span>
                      <span className="text-emerald-600 inline-flex items-center gap-1"><Zap className="h-4 w-4" /> Active</span>
                    </div>
                    <ul className="mt-2 text-sm text-muted-foreground list-disc list-inside">
                      <li>Release payment on delivery ZK‑proof</li>
                      <li>Auto‑issue compliance credential</li>
                      <li>Tokenize and retire carbon credits</li>
                    </ul>
                  </div>
                </CardContent>
                <div aria-hidden className="pointer-events-none absolute -inset-1 rounded-[14px] bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-transparent blur-xl" />
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section id="outcomes" className="container mx-auto py-20 md:py-24">
        <div className="mb-10 md:mb-14 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Expected outcomes</h2>
          <p className="mt-3 text-muted-foreground">What you achieve with ChainCred across your supply chain.</p>
        </div>
        <div className="grid gap-6 md:gap-8 md:grid-cols-3">
          <FeatureCard icon={<ShieldCheck className="h-6 w-6" />} title="End‑to‑end transparency" desc="All product movements immutably recorded on blockchain, providing a tamper‑proof history for all stakeholders." />
          <FeatureCard icon={<Fingerprint className="h-6 w-6" />} title="Privacy‑preserving identity" desc="DIDs + ZKPs let participants verify credentials without revealing sensitive data." />
          <FeatureCard icon={<MapPin className="h-6 w-6" />} title="Real‑time tracking" desc="IoT GPS/GSM streams status and environment for live visibility and alerts." />
          <FeatureCard icon={<Leaf className="h-6 w-6" />} title="Carbon tokenization" desc="Per‑shipment emissions calculated, logged, and converted into blockchain tokens for ESG." />
          <FeatureCard icon={<Zap className="h-6 w-6" />} title="Smart contract automation" desc="Onboarding, transfers, emission recording and minting executed automatically." />
          <FeatureCard icon={<FileCheck2 className="h-6 w-6" />} title="Trust & verification" desc="Auditors, regulators, and customers verify product legitimacy directly on‑chain." />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto py-20 md:py-24">
        <div className="mb-10 md:mb-14 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything supply chains need to be trusted</h2>
          <p className="mt-3 text-muted-foreground">Designed for manufacturers, distributors, retailers, and consumers who demand verifiable transparency without compromising privacy.</p>
        </div>
        <div className="grid gap-6 md:gap-8 md:grid-cols-3">
          <FeatureCard icon={<ShieldCheck className="h-6 w-6" />} title="End‑to‑end transparency" desc="Publicly auditable provenance and events anchored on blockchain for tamper‑evident traceability." />
          <FeatureCard icon={<Fingerprint className="h-6 w-6" />} title="Private identity & compliance" desc="DIDs with zero‑knowledge proofs enable selective disclosure and secure compliance verification." />
          <FeatureCard icon={<MapPin className="h-6 w-6" />} title="Real‑time tracking" desc="GPS ingestion and AI predictions provide accurate ETAs and route anomaly detection." />
          <FeatureCard icon={<Leaf className="h-6 w-6" />} title="Carbon & ESG" desc="Track emissions per shipment and tokenize credits for offsets aligned with ESG goals." />
          <FeatureCard icon={<FileCheck2 className="h-6 w-6" />} title="Verifiable credentials" desc="Eliminate document fraud with cryptographically signed, tamper‑proof credentials." />
          <FeatureCard icon={<Cpu className="h-6 w-6" />} title="Smart contracts" desc="Automate settlements, compliance, and workflows with programmable logic on‑chain." />
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-muted/40">
        <div className="container mx-auto py-20 md:py-24">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">How ChainCred works</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            <Step n={1} title="Establish identity" desc="Participants receive DIDs and register capabilities." icon={<Fingerprint className="h-5 w-5" />} />
            <Step n={2} title="Prove compliance" desc="ZK proofs verify licenses and certifications without revealing data." icon={<ShieldCheck className="h-5 w-5" />} />
            <Step n={3} title="Track & predict" desc="GPS signals stream on‑chain; AI predicts ETAs and detects anomalies." icon={<MapPin className="h-5 w-5" />} />
            <Step n={4} title="Automate & offset" desc="Smart contracts trigger payments and carbon credit tokenization." icon={<Leaf className="h-5 w-5" />} />
          </div>
        </div>
      </section>

      {/* ESG */}
      <section id="esg" className="container mx-auto py-20 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Carbon visibility, automated offsets</h2>
            <p className="mt-3 text-muted-foreground">ChainCred calculates CO₂ across routes, modes, and suppliers with verifiable methodology. Automatically mint and retire credits as shipments move.</p>
            <div className="mt-6 space-y-4">
              <Emissions label="Shipment ACME‑9284" value={42} />
              <Emissions label="Container 12B‑SEA" value={67} />
              <Emissions label="Lane SG → DE" value={23} />
            </div>
            <div className="mt-6 flex gap-3">
              <Button variant="glow"><Leaf className="h-4 w-4 mr-2" /> Offset emissions</Button>
              <Button variant="outline"><FileCheck2 className="h-4 w-4 mr-2" /> View audit trail</Button>
            </div>
          </div>
          <Card className="border-0 shadow-lg ring-1 ring-border/60">
            <CardHeader>
              <CardTitle className="text-xl">ESG Credit Wallet</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid grid-cols-3 gap-4">
                <MiniStat label="Credits" value="12,450" />
                <MiniStat label="Retired" value="9,870" />
                <MiniStat label="Live price" value="$18.12" />
              </div>
              <div className="rounded-xl border p-4">
                <div className="text-sm font-medium mb-2">Recent activity</div>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2"><Leaf className="h-4 w-4 text-emerald-600" /> Retired 120 tCO₂e for ACME‑9284</li>
                  <li className="flex items-center gap-2"><Rocket className="h-4 w-4 text-cyan-600" /> Minted 80 tCO₂e from rail mode</li>
                  <li className="flex items-center gap-2"><Zap className="h-4 w-4 text-emerald-600" /> Auto‑offset enabled for 14 lanes</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className="bg-muted/40">
        <div className="container mx-auto py-20 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Verifiable credentials, fraud‑proof</h2>
              <p className="mt-3 text-muted-foreground">Documents are issued as W3C Verifiable Credentials. Verify instantly on‑chain with zero‑knowledge selective disclosure.</p>
              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Certificates and licenses</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Sustainability attestations</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Proof of origin and handling</li>
              </ul>
            </div>
            <CredentialCard />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto py-20 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">See ChainCred in action</h2>
          <p className="mt-3 text-muted-foreground">Schedule a walkthrough tailored to your supply chain. No sales spam.</p>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a href="mailto:hello@chaincred.example" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto">Email us</Button>
          </a>
          <a href="#features" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">Explore features</Button>
          </a>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-3 bg-background/80">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function InfoPill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs bg-background">
      {icon}
      {label}
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <Card className="h-full border-0 ring-1 ring-border/70">
      <CardContent className="p-6">
        <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 text-emerald-700">
          {icon}
        </div>
        <h3 className="mt-4 text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  );
}

function Step({ n, title, desc, icon }: { n: number; title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="relative rounded-xl border p-5 bg-background">
      <div className="absolute -top-3 -left-3 h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 text-white text-xs font-bold grid place-items-center">
        {n}
      </div>
      <div className="h-9 w-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 text-emerald-700">
        {icon}
      </div>
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function Emissions({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">{value} kg CO₂e</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
        <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500" style={{ width: `${Math.min(100, value)}%` }} />
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border p-4 text-center bg-background">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function CredentialCard() {
  return (
    <Card className="border-0 shadow-lg ring-1 ring-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl">Compliance Credential</CardTitle>
        <p className="text-sm text-muted-foreground">Selective disclosure ZK proof</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Holder</div>
            <div className="font-medium">ACME Manufacturing Ltd.</div>
          </div>
          <div>
            <div className="text-muted-foreground">Issuer</div>
            <div className="font-medium">Global Trade Authority</div>
          </div>
          <div>
            <div className="text-muted-foreground">Credential</div>
            <div className="font-medium">ISO 9001:2015</div>
          </div>
          <div>
            <div className="text-muted-foreground">Status</div>
            <div className="inline-flex items-center gap-2 text-emerald-600 font-medium"><ShieldCheck className="h-4 w-4" /> Valid</div>
          </div>
        </div>
        <div className="rounded-xl border p-4 bg-muted/40 text-xs">
          <div className="text-muted-foreground mb-1">ZK Proof</div>
          <code className="block overflow-x-auto">0x1d3a2c...f9b1 · age &gt; 18 · license valid · region: EU</code>
        </div>
        <div className="flex gap-3">
          <Button variant="glow" className="flex-1"><ShieldCheck className="h-4 w-4 mr-2" /> Verify</Button>
          <Button variant="outline" className="flex-1"><FileCheck2 className="h-4 w-4 mr-2" /> Export</Button>
        </div>
      </CardContent>
    </Card>
  );
}

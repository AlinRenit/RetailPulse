import { Zap, CheckCircle2 } from "lucide-react";

const before = [
  "Wait for end-of-day reports",
  "React to problems after they occur",
  "Guess at inventory needs",
  "Lose revenue daily",
];

const after = [
  "Receive early warnings",
  "Prevent problems proactively",
  "Make data-backed decisions",
  "Protect revenue daily",
];

const SolutionSection = () => {
  return (
    <section id="solution" className="relative py-24">
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="relative container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Zap className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">The Solution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Meet <span className="text-gradient">RetailPulse</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Detects city-level demand-supply mismatch early and helps retailers move stock before stock-outs or wastage occurs. No complex AI — just early visibility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Before */}
          <div className="p-8 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-bold text-destructive mb-6">Before RetailPulse</h3>
            <ul className="space-y-4">
              {before.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-destructive/50 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="p-8 rounded-2xl border border-primary/30 bg-primary/5 glow-sm">
            <h3 className="text-lg font-bold text-primary mb-6">After RetailPulse</h3>
            <ul className="space-y-4">
              {after.map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;

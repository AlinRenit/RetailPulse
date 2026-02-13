import { ArrowRight, BarChart3, TrendingUp, ShieldCheck } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-8">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-sm font-medium text-primary">DevSpace '26 — Team CodeForce</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
            <span className="text-gradient">RetailPulse</span>
            <br />
            <span className="text-foreground">Stopping Daily Revenue Loss</span>
            <br />
            <span className="text-muted-foreground font-semibold text-4xl sm:text-5xl lg:text-5xl">Before It Happens</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            Unified Supply Chain & Customer Intelligence Data Hub — detect city-level demand-supply mismatches early and move stock before stock-outs or wastage occurs.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <a href="#solution" className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground font-semibold px-7 py-3.5 rounded-lg glow-sm hover:opacity-90 transition-opacity">
              Explore Solution <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#how-it-works" className="inline-flex items-center gap-2 border border-border bg-card/50 text-foreground font-semibold px-7 py-3.5 rounded-lg hover:bg-card transition-colors">
              How It Works
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: BarChart3, label: "Real-Time Analytics", desc: "Unified data from all channels" },
              { icon: TrendingUp, label: "Revenue Protection", desc: "Prevent daily stock-out losses" },
              { icon: ShieldCheck, label: "Smart Alerts", desc: "Early demand-supply warnings" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-start gap-3 p-4 rounded-xl bg-card/40 border border-border/50 backdrop-blur-sm">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

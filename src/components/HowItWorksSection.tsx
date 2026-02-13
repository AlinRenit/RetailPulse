import { Database, Sparkles, GitCompareArrows, BellRing } from "lucide-react";

const steps = [
  {
    icon: Database,
    num: "01",
    title: "Collect Data",
    desc: "Ingest sales, inventory, and logistics data from POS, e-commerce, and warehouse systems using batch and near real-time pipelines.",
  },
  {
    icon: Sparkles,
    num: "02",
    title: "Clean & Organize",
    desc: "Validate, clean, and transform raw data into a structured star schema with fact and dimension tables. Preserve history via SCD.",
  },
  {
    icon: GitCompareArrows,
    num: "03",
    title: "Compare Demand",
    desc: "Run intelligent comparisons across cities to spot demand-supply mismatches before they turn into stock-outs or wastage.",
  },
  {
    icon: BellRing,
    num: "04",
    title: "Highlight Risk",
    desc: "Present clear, actionable alerts to managers via an interactive dashboard with revenue trends, inventory turnover, and delivery performance.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Architecture</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4">
            How RetailPulse Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A straightforward four-step pipeline that transforms scattered retail data into actionable intelligence.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map(({ icon: Icon, num, title, desc }, i) => (
            <div key={title} className="relative group">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-px border-t border-dashed border-primary/30 z-0" />
              )}
              <div className="relative z-10 p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors h-full">
                <span className="text-xs font-mono font-bold text-primary/50 mb-3 block">{num}</span>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

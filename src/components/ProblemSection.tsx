import { AlertTriangle, Clock, Database, BrainCircuit } from "lucide-react";

const problems = [
  {
    icon: Database,
    title: "Scattered Data Systems",
    desc: "Sales data, inventory records, and logistics information exist in separate systems. No unified view means no early warnings.",
  },
  {
    icon: Clock,
    title: "Reports Come Too Late",
    desc: "Managers receive insights only after stock-outs occur. By the time they know, revenue is already lost.",
  },
  {
    icon: BrainCircuit,
    title: "Reactive Decision-Making",
    desc: "Without predictive indicators, teams constantly fight fires rather than preventing problems.",
  },
];

const ProblemSection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-destructive mb-4">
            <AlertTriangle className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">The Problem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            The Hidden Daily Loss in Retail
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Mid-sized retailers with 50+ stores face this daily: fast-moving products go out of stock in high-demand cities while excess inventory sits unsold elsewhere.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {problems.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group p-6 rounded-2xl bg-card border border-border hover:border-destructive/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                <Icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-3xl mx-auto p-6 rounded-2xl border border-destructive/20 bg-destructive/5 text-center">
          <p className="text-foreground font-semibold">
            Late information causes real financial loss.{" "}
            <span className="text-muted-foreground font-normal">
              When you learn about a stock-out after it happens, you've already lost that day's revenue.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;

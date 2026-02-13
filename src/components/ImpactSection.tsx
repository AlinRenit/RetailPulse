import { IndianRupee, PackageCheck, Heart, Rocket, Layers, Settings } from "lucide-react";

const impacts = [
  { icon: IndianRupee, title: "Prevents Stock-Out Losses", desc: "Preventing one day of stock-out across 10 stores can save ₹2-3 lakhs. Multiply across 50+ stores and 365 days." },
  { icon: PackageCheck, title: "Reduces Holding Costs", desc: "Moving excess stock prevents spoilage, markdowns, and warehousing expenses for idle products." },
  { icon: Heart, title: "Improves Customer Trust", desc: "Consistent product availability builds loyalty and strengthens brand reputation." },
];

const roadmap = [
  { icon: Rocket, num: "1", title: "Immediate Value", desc: "Start preventing stock-out losses from day one with early warning alerts." },
  { icon: Layers, num: "2", title: "Future Enhancement", desc: "Layer in AI-based demand forecasting and automated transfer recommendations." },
  { icon: Settings, num: "3", title: "Scalable Growth", desc: "Expand from city-level to store-level optimization across the supply chain." },
];

const ImpactSection = () => {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="relative container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Impact</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4">
            The Financial Impact
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {impacts.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Roadmap */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-foreground">
            Act Early, Save Daily, <span className="text-gradient">Scale Smarter</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {roadmap.map(({ icon: Icon, num, title, desc }) => (
            <div key={title} className="relative p-6 rounded-2xl bg-card border border-border">
              <span className="text-5xl font-black text-primary/10 absolute top-4 right-6">{num}</span>
              <div className="relative z-10">
                <Icon className="w-6 h-6 text-primary mb-3" />
                <h4 className="font-bold text-foreground mb-2">{title}</h4>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;

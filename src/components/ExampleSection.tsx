import { MapPin, AlertCircle, ArrowRightLeft } from "lucide-react";

const ExampleSection = () => {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Real Example</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4">
            Chennai & Bangalore
          </h2>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 items-stretch">
          {/* Chennai */}
          <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/20">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-destructive" />
              <h3 className="font-bold text-foreground">Chennai</h3>
            </div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-destructive bg-destructive/10 px-3 py-1 rounded-full mb-4">
              High Demand · Low Stock
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Product X is selling rapidly. Current stock will run out within 48 hours based on sales velocity.
            </p>
          </div>

          {/* Alert center */}
          <div className="p-6 rounded-2xl border border-primary/30 bg-primary/5 glow-sm flex flex-col items-center justify-center text-center">
            <ArrowRightLeft className="w-8 h-8 text-primary mb-4" />
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">RetailPulse Alert</span>
            </div>
            <p className="text-sm text-foreground leading-relaxed">
              "Product X likely to run out in Chennai in 48 hours. Excess stock available in Bangalore. Recommend inter-city transfer."
            </p>
          </div>

          {/* Bangalore */}
          <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-foreground">Bangalore</h3>
            </div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              Low Demand · Excess Stock
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Product X has 40% more stock than needed. Risk of spoilage or markdowns increasing daily.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExampleSection;

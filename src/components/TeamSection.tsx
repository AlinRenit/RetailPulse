import { Users } from "lucide-react";

const members = [
  { name: "Dharshana R", id: "24BCB0111" },
  { name: "Alin Renit", id: "24BCE2723" },
  { name: "Vividha Senthil Mohan", id: "24BCB0159" },
  { name: "Sarvesh", id: "25BDE0116" },
  { name: "Smrithi V", id: "25BBT0088" },
];

const TeamSection = () => {
  return (
    <section className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Users className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Team CodeForce</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Built by Passionate Engineers
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {members.map(({ name, id }) => (
            <div key={id} className="px-6 py-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors text-center">
              <p className="font-semibold text-foreground">{name}</p>
              <p className="text-xs text-muted-foreground font-mono mt-1">{id}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <span className="text-xs font-mono text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
            Track: Smart Retail Data Engineering & Analytics
          </span>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

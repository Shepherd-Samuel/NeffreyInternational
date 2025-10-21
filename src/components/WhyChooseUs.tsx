import { Shield, Clock, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Reliability",
    description:
      "Our reputation is built on trust. From excavation to material supply, we deliver exactly what we promise—on time, every time. Clients count on us because we prioritize consistency, clear communication, and dependable service across every stage of a project.",
  },
  {
    icon: Clock,
    title: "Efficiency",
    description:
      "We understand that in construction, time is money. By leveraging modern equipment, proven processes, and a skilled workforce, we eliminate unnecessary delays and maximize productivity. This ensures that your projects are completed faster without compromising quality.",
  },
  {
    icon: Award,
    title: "Quality",
    description:
      "At Neffrey International Limited, quality isn’t just a standard—it’s our culture. We use durable materials, apply strict quality controls, and employ experienced professionals to guarantee results that not only meet industry standards but also exceed client expectations.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We bring strength, integrity, and professionalism to every
            construction project, making us the partner you can depend on.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-8 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

import { Wrench, Truck, Package, HardHat } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Wrench,
    title: "Excavation",
    description:
      "From groundbreaking to precision grading, our excavation services combine modern machinery with skilled operators to lay the strongest foundation for your project.",
  },
  {
    icon: Truck,
    title: "Dumping Services",
    description:
      "We handle construction debris and site clearance with speed and reliability, ensuring a clean and safe environment throughout every phase of your build.",
  },
  {
    icon: Package,
    title: "Construction Materials",
    description:
      "Supplying premium sand, gravel, cement, and other vital materials, we guarantee consistent quality and on-time delivery to keep your projects moving smoothly.",
  },
  {
    icon: HardHat,
    title: "Construction Solutions",
    description:
      "From site preparation to project management, our all-in-one construction solutions deliver efficiency, safety, and craftsmanship that stand the test of time.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive construction solutions tailored to your needs—
            delivering excellence from concept to completion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.png";
import project7 from "@/assets/project-7.jpg";
import project8 from "@/assets/project-8.jpg";
import project9 from "@/assets/project-9.jpg";
import project10 from "@/assets/project-10.jpg";
import project11 from "@/assets/project-11.jpg";
import project12 from "@/assets/project-12.jpg";

const projects = [
  {
    image: project1,
    title: "Excavation",
    description: "Efficient excavation solutions for commercial and residential projects.",
  },
  {
    image: project2,
    title: "Infrastructure Development",
    description: "Large-scale road construction and earth moving project",
  },
  {
    image: project3,
    title: "Residential Development",
    description: "Housing project with full construction materials supply",
  },
  {
    image: project4,
    title: "Building",
    description: "Excellent building solutions for commercial and residential projects.",
  },
  {
    image: project5,
    title: "Delivery of Construction Materials",
    description: "Delivery of various materials for construction to 99% destinations in the country",
  },
  {
    image: project6,
    title: "Residential Development",
    description: "Housing project with full construction materials supply",
  },
  {
    image: project7,
    title: "Residential Development",
    description: "Housing project with full construction materials supply",
  },
  {
    image: project8,
    title: "Commercial Complex",
    description: "Modern office building with complete excavation and foundation work",
  },
  {
    image: project9,
    title: "Construction Materials",
    description: "Top-quality sand, gravel, and bricks delivered to your site.",
  },
  {
    image: project10,
    title: "Commercial Complex",
    description: "Modern office building with complete excavation and foundation work",
  },
  {
    image: project11,
    title: "Equipment Hire",
    description: "Heavy machinery and skilled operators for every type of project.",
  },
  {
    image: project12,
    title: "Roadworks",
    description: "Grading & site preparation for access roads.",
  },

];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See some of our completed construction projects showcasing our
            commitment to quality and excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-white/90">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

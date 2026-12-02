import { ExternalLink, Folder, ArrowRight, Flame, Layout, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/i18n";
import { projects, statusLabels, type Project } from "@/data/projects";

const Projects = () => {
  const navigate = useNavigate();
  const { pick, to, t } = useI18n();

  const getStatusDetails = (status: string) => {
    switch (status) {
      case "Vydáno":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "Ve vývoji":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const projectIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    "LUGAS s.r.o.": Flame,
    "Lugas": Flame,
    "Seply": Layout,
    "Classmate": Users,
  };

  // Na hlavní stránce zobrazíme LUGAS s.r.o. (vlevo) a Seply (vpravo)
  const featuredTitles = ["LUGAS s.r.o.", "Seply"];
  const featuredProjects = featuredTitles
    .map(title => projects.find(project => project.title === title))
    .filter((project): project is Project => Boolean(project));

  const handleShowAllProjects = () => {
    navigate(to("projects"));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <section id="projekty" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative z-10 px-4">
        <div className="max-w-4xl mx-auto">
          <div data-reveal className="text-center mb-16">
            <h2 className="text-sm font-mono text-primary mb-4">// {pick("PROJEKTY", "PROJECTS")}</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              {pick("Na čem", "What I'm")} <span className="text-gradient">{pick("pracuji", "working on")}</span>
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {pick("Ukázka mých nejzajímavějších projektů.", "A selection of my most interesting projects.")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => {
              const Icon = projectIcons[project.title] || Folder;
              return (
                <div
                  key={project.title}
                  data-reveal className="spotlight group p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="h-10 w-10 text-primary" />
                  <div className="flex gap-2">
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="text-muted-foreground hover:text-primary transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="mb-2">
                  <Badge variant="outline" className={`font-mono text-[10px] uppercase tracking-wider ${getStatusDetails(project.status)}`}>
                    {t(statusLabels[project.status])}
                  </Badge>
                </div>

                <h4 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {pick(project.title, project.titleEn ?? project.title)}
                </h4>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">
                  {t(project.description)}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-mono bg-primary/10 text-primary rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
          </div>

          <div className="text-center mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="glow" onClick={handleShowAllProjects}>
              {pick("Zobrazit všechny projekty", "View all projects")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" asChild>
              <a href="https://github.com/plojharsim" target="_blank" rel="noopener noreferrer">
                {pick("Více na GitHubu", "More on GitHub")}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
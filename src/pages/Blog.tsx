import { usePageTitle } from "@/hooks/use-page-title";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, Clock, ArrowRight, MessageSquareOff } from "lucide-react";
import { Link } from "react-router-dom";
import { blogPosts, categoryLabels } from "@/data/blog";
import { useI18n } from "@/i18n";

const Blog = () => {
  const { pick, postPath, t } = useI18n();
  usePageTitle("Blog");
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-16 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {pick("Můj", "My")} <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {pick("Sdílím své zkušenosti, postřehy a novinky ze světa technologií.", "I share my experience, insights and news from the world of technology.")}
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container max-w-4xl mx-auto">
          {blogPosts.length > 0 ? (
            <div className="grid gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.slug.cs}
                  data-reveal className="spotlight group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
                >
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="px-2 py-1 rounded bg-primary/10 text-primary font-mono text-xs uppercase">
                      {t(categoryLabels[post.category])}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {t(post.date)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {t(post.readTime)}
                    </div>
                  </div>
                  
                  <Link to={postPath(post)}>
                    <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {t(post.title)}
                    </h2>
                  </Link>
                  
                  <p className="text-muted-foreground text-lg mb-6">
                    {t(post.excerpt)}
                  </p>
                  
                  <Link
                    to={postPath(post)}
                    className="inline-flex items-center text-primary font-medium hover:gap-2 transition-all"
                  >
                    {pick("Číst více", "Read more")} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 px-6 rounded-3xl border border-dashed border-border bg-card/30 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mb-8">
                <MessageSquareOff className="h-10 w-10 text-primary/40" />
              </div>
              <h2 className="text-2xl font-bold mb-4">{pick("Blog je zatím prázdný", "The blog is empty for now")}</h2>
              <p className="text-muted-foreground max-w-md text-lg">
                {pick("Pracuji na zajímavých tématech, o kterých bych chtěl psát. Brzy se tu objeví první příspěvky!", "I'm working on interesting topics I'd like to write about. The first posts will appear here soon!")}
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
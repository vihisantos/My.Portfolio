import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { SectionDivider } from "@/components/SectionDivider";
import { Playground } from "@/components/Playground";
import { FigmaCard } from "@/components/ui-library/FigmaCard";
import { HolographicCard } from "@/components/HolographicCard";
import { Footer } from "@/components/Footer";
import { TechStack } from "@/components/TechStack";
// import { technologies } from "@/components/TechStack";
import { FunMetrics } from "@/components/FunMetrics";
import { Timeline } from "@/components/Timeline";
// import { SkillChart } from "@/components/SkillChart";
import { AdvancedProjectFilter } from "@/components/AdvancedFilterModal";
import { ContactForm } from "@/components/ContactForm";
import { Testimonials } from "@/components/Testimonials";
import { DownloadCV } from "@/components/DownloadCV";
import { Certificates } from "@/components/Certificates";
import { ScrollFadeIn } from "@/components/ScrollFadeIn";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Code2, Database, GitBranch, Zap } from "lucide-react";
import ecommerceImg from "@/assets/projects/ecommerce.png";
import taskManagementImg from "@/assets/projects/task-management.png";
import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SpotifyWidget } from "@/components/SpotifyWidget";
import { SocialHub } from "@/components/SocialHub";
// import { Loader } from "@/components/Loader";
import { getProjects } from "@/data/projects";
import { Link, useNavigate, useLocation } from "react-router-dom";

const profilePhotoUrl = "https://cdn.builder.io/api/v1/image/assets%2Fcc7241044f564726a1519da181bd3eaa%2F5c680c48aefc4fabb891e721833c1d9e?format=webp&width=800";

export default function Index() {
  const { t, language } = useLanguage();
  const [filters, setFilters] = useState<{ selectedTechs: string[]; searchQuery: string; projectType?: string }>({
    selectedTechs: [],
    searchQuery: '',
  });
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll to hash on mount or hash change
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100); // Small delay to ensure DOM is ready
      }
    }
  }, [location.hash]);

  const handleProjectClick = (project: any) => {
    navigate(`/project/${project.id}`);
  };

  const allProjects = useMemo(() => getProjects(t), [t]);

  // Get unique technologies for filter
  const allTechnologies = useMemo(() => Array.from(
    new Set(allProjects.flatMap((p) => p.technologies))
  ), [allProjects]);

  // Filter projects based on technologies, search, and type
  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      // Tech filter
      if (filters.selectedTechs.length > 0) {
        if (!filters.selectedTechs.every((tech) => p.technologies.includes(tech))) return false;
      }
      // Search filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(query);
        const matchDesc = p.description.toLowerCase().includes(query);
        const matchTech = p.technologies.some(t => t.toLowerCase().includes(query));
        if (!matchTitle && !matchDesc && !matchTech) return false;
      }
      // Type filter
      if (filters.projectType) {
        const techs = p.technologies || [];
        if (filters.projectType === 'desktop' && !techs.includes('Python') && !techs.includes('CustomTkinter')) return false;
        if (filters.projectType === 'mobile' && !techs.includes('React Native')) return false;
      }
      return true;
    });
  }, [filters, allProjects]);

  // Home page only shows 6 projects
  const displayProjects = filteredProjects.slice(0, 6);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 overflow-x-hidden">
      <SEO
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        keywords={t('seo.home.keywords')}
        url="/"
        structuredData={[
          {
            "@type": "Person",
            "name": "Vitor Santos",
            "givenName": "Vitor",
            "familyName": "Santos",
            "jobTitle": "Full-Stack Developer & UX/UI Designer",
            "url": "https://vihisantos.github.io/My.Portfolio",
            "sameAs": [
              "https://github.com/vihisantos/",
              "https://www.linkedin.com/in/manoel-vitor-santos-santana-627a05227/",
              "https://www.instagram.com/vih_isantos.dev/"
            ],
            "image": profilePhotoUrl
          },
          {
            "@type": "WebSite",
            "name": "Vitor.dev | Portfolio",
            "url": "https://vihisantos.github.io/My.Portfolio",
            "potentialAction": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://vihisantos.github.io/My.Portfolio/projects?search={search_term_string}"
              },
              "query-input": "required name=search_term_string"
            }
          }
        ]}
      />
      <Navigation />

      {/* Hero Section */}
      <section className="section-padding pb-32 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 relative">
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary">
                  {t('hero.badge')}
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
                {t('hero.title')}{" "}
                <span className="gradient-text">{t('hero.titleGradient')}</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl">
                {t('hero.description')}
              </p>

              <div className="pt-6 pb-2">
                <SocialHub />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#projects"
                  className="group relative px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold smooth-transition hover:shadow-xl hover:shadow-primary/30 flex items-center justify-center gap-2 overflow-hidden hover-lift"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {t('hero.viewWork')} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-[-25deg] -translate-x-full group-hover:animate-shine" />
                </a>
                <a
                  href="#contact"
                  className="px-8 py-3 rounded-lg border border-primary/20 bg-primary/5 dark:bg-white/5 backdrop-blur-sm hover:border-primary text-primary hover:bg-primary/10 font-semibold smooth-transition flex items-center justify-center gap-2 hover-lift"
                >
                  {t('hero.getInTouch')}
                </a>
              </div>

              <FunMetrics />
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 border border-border">
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-3 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full"
                      style={{
                        width: `${100 - i * 15}%`,
                      }}
                    ></div>
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg border border-primary/20"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider to blend into About Section */}
        <SectionDivider position="bottom" fill="text-white dark:text-slate-950" type="wave" height="h-24" className="scale-y-[-1]" />
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container-custom">
          {/* Bio Section - Full Width */}
          <div className="mb-12 space-y-8 max-w-4xl">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                {t('about.badge')}
              </span>
              <h2 className="text-4xl font-bold mt-2">
                {t('about.title')}{" "}
                <span className="gradient-text">{t('about.titleGradient')}</span>
              </h2>
            </div>

            <p className="text-lg text-muted-foreground">
              {t('about.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              {/* 
              <div>
                <h3 className="font-bold text-lg mb-6">{t('about.skillsTitle')}</h3>
                <SkillChart />
              </div>
              */}

              <div>
                <h3 className="font-bold text-lg mb-6">Minhas Competências</h3>

                {/* Skills Cards - Moved from Right Column */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="glass-card p-6 rounded-2xl space-y-2 hover:border-primary/50 transition-colors group">
                    <Code2 className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="font-semibold">{t('about.frontend')}</h3>
                    <p className="text-sm text-muted-foreground min-h-[40px]">
                      {t('about.frontendDesc')}
                    </p>
                  </div>

                  <div className="glass-card p-6 rounded-2xl space-y-2 hover:border-secondary/50 transition-colors group">
                    <Database className="w-8 h-8 text-secondary group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="font-semibold">{t('about.backend')}</h3>
                    <p className="text-sm text-muted-foreground min-h-[40px]">
                      {t('about.backendDesc')}
                    </p>
                  </div>

                  <div className="glass-card p-6 rounded-2xl space-y-2 hover:border-accent/50 transition-colors group">
                    <GitBranch className="w-8 h-8 text-accent group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="font-semibold">{t('about.databases')}</h3>
                    <p className="text-sm text-muted-foreground min-h-[40px]">
                      {t('about.databasesDesc')}
                    </p>
                  </div>

                  <div className="glass-card p-6 rounded-2xl space-y-2 hover:border-primary/50 transition-colors group">
                    <Zap className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="font-semibold">{t('about.devops')}</h3>
                    <p className="text-sm text-muted-foreground min-h-[40px]">
                      {t('about.devopsDesc')}
                    </p>
                  </div>
                </div>

                {/* Tech Stack - Categorized Icons */}
                <TechStack />
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-lg mb-6">{t('about.educationTitle')}</h3>
                <Timeline />
              </div>



              <div className="pt-4 flex flex-wrap gap-4">
                <Certificates />
                <DownloadCV />
              </div>
            </div>

            <div className="space-y-8">
              {/* Profile Photo */}
              <div className="relative mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl"></div>
                <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 border border-border overflow-hidden">
                  <img
                    src={profilePhotoUrl}
                    alt="Profile"
                    width="800"
                    height="800"
                    decoding="async"
                    className="w-full h-auto rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="section-padding bg-slate-50 dark:bg-slate-900 pb-32 relative">
        <div className="container-custom relative z-10">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              {t('projects.badge')}
            </span>
            <h2 className="text-4xl font-bold mt-2">
              {t('projects.title')}{" "}
              <span className="gradient-text">{t('projects.titleGradient')}</span>
            </h2>
            <p className="text-lg text-muted-foreground mt-4">
              {t('projects.description')}
            </p>
          </div>

          <AdvancedProjectFilter technologies={allTechnologies} onFilterChange={setFilters} projects={allProjects} />
          <div className="mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProjects.map((project, index) => {
              // Calculate delay for stagger effect
              const delay = index * 100;

              return (
                <ScrollFadeIn key={project.id} delay={delay}>
                  <HolographicCard>
                    <div
                      onClick={() => handleProjectClick(project)}
                      className="group bg-white dark:bg-slate-950/50 rounded-2xl overflow-hidden border border-border hover:border-primary/50 smooth-transition cursor-pointer hover:shadow-xl h-full flex flex-col"
                    >
                      <div className="relative aspect-video overflow-hidden">
                        <div className="absolute inset-0 bg-primary/20 group-hover:opacity-0 smooth-transition z-10" />
                        <img
                          src={project.image}
                          alt={project.title}
                          width="640"
                          height="360"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute top-4 right-4 z-20">
                          {project.badgeType === 'sale' ? (
                            <span className="bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-400 shadow-lg shadow-emerald-500/20 uppercase tracking-wider">
                              {project.badge}
                            </span>
                          ) : project.badgeType === 'new' ? (
                            <span className="bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full border border-blue-400 shadow-lg shadow-blue-500/20 uppercase tracking-wider">
                              {t('uiLibrary.newFreeApp')}
                            </span>
                          ) : (
                            <span className="bg-background/80 backdrop-blur-sm text-foreground text-xs font-bold px-3 py-1 rounded-full border border-border">
                              {project.badge || project.technologies[0]}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-xl font-bold group-hover:text-primary smooth-transition line-clamp-1 relative z-20">
                            {project.title}
                          </h3>
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary smooth-transition relative z-20"
                          >
                            <Zap size={18} />
                          </a>
                        </div>

                        <p className="text-muted-foreground text-sm mb-6 line-clamp-3 flex-1 relative z-20">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-auto relative z-20">
                          {project.technologies.slice(0, 3).map((tech: string) => (
                            <span
                              key={tech}
                              className="bg-secondary/10 text-secondary text-xs px-2 py-1 rounded-md font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 opacity-0 group-hover:opacity-100 smooth-transition relative z-20">
                          <div
                            className="text-sm font-semibold text-primary flex items-center gap-1"
                          >
                            {t('projects.viewProject')} <ArrowRight size={14} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </HolographicCard>
                </ScrollFadeIn>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-white dark:bg-slate-950 border border-border hover:border-primary text-primary font-semibold smooth-transition hover:shadow-lg"
            >
              {t('projects.viewAll')} <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Curve Divider to blend into Capybara Section */}
        <SectionDivider position="bottom" fill="text-white dark:text-slate-950" type="curve" height="h-24" className="scale-y-[-1]" />
      </section>

      {/* Empreendedorismo: a Holding é apresentada no site institucional. */}
      <section id="capybara" className="section-padding bg-slate-50 dark:bg-slate-900">
        <div className="container-custom">
          <ScrollFadeIn>
            <div className="max-w-4xl mx-auto rounded-3xl border border-primary/20 bg-white dark:bg-slate-950 p-8 sm:p-12 shadow-xl">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                {language === "pt" ? "Empreendedorismo" : "Entrepreneurship"}
              </span>
              <div className="mt-3 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                <div className="max-w-2xl">
                  <h2 className="text-3xl sm:text-4xl font-bold">Capybara Holding</h2>
                  <p className="text-lg text-muted-foreground mt-4">
                    {language === "pt"
                      ? "Sou fundador e proprietário da Capybara Holding. É por meio dela que organizo e conduzo meus projetos e desenvolvimentos digitais."
                      : "I am the founder and owner of Capybara Holding, the company through which I organize and lead my digital projects and development work."}
                  </p>
                </div>
                <a href="https://capybaraholding.com.br" target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg hover:shadow-primary/25 smooth-transition">
                  {language === "pt" ? "Conheça a Capybara Holding" : "Visit Capybara Holding"}
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Playground Section */}
      <section className="section-padding overflow-hidden pb-32 relative">
        <div className="container-custom relative z-10">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              {t('playground.badge')}
            </span>
            <h2 className="text-3xl font-bold mt-2">
              {t('playground.title')}
            </h2>
          </div>
          <Playground />
        </div>

        {/* Wave Divider to blend into Testimonials Section */}
        <SectionDivider position="bottom" fill="text-slate-50 dark:text-slate-900" type="wave" height="h-24" className="scale-y-[-1]" />
      </section>

      {/* Testimonials Section */}
      <section className="bg-slate-50 dark:bg-slate-900">
        <ScrollFadeIn>
          <Testimonials />
        </ScrollFadeIn>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding pt-32 pb-40 bg-gradient-to-br from-primary/5 to-secondary/5 relative">
        {/* Wave Divider blending from Testimonials */}
        <SectionDivider position="top" fill="text-slate-50 dark:text-slate-900" type="wave" height="h-24" className="scale-y-[-1]" />

        <div className="container-custom relative z-10">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                {t('contact.title')}{" "}
                <span className="gradient-text">{t('contact.titleGradient')}</span>
              </h2>

              <p className="text-lg text-muted-foreground">
                {t('contact.description')}
              </p>
            </div>

            <ScrollFadeIn>
              <ContactForm />
            </ScrollFadeIn>

            <div className="mt-12 pt-8 border-t border-border text-center">
              <p className="text-sm text-muted-foreground">
                {t('contact.available')}
              </p>
            </div>
          </div>
        </div>

        {/* Wave Divider to blend into Footer */}
        <SectionDivider
          position="bottom"
          fill="text-[#f8fafc] dark:text-[#090F20]"
          type="wave"
          height="h-24"
          className="scale-y-[-1]"
        />
      </section>

      <Footer />
      <FloatingWhatsApp />
      <SpotifyWidget />
    </div>
  );
}

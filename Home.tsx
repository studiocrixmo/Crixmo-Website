import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Instagram,
  Menu,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";

type ProjectCategory = "All" | "Identity" | "Digital" | "Visual";
type FormStatus = "idle" | "info" | "error";

type Project = {
  id: string;
  name: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  descriptor: string;
  visual: "noir" | "vantage" | "velocity" | "studio";
  overview: string;
  challenge: string;
  direction: string;
  approach: string;
  identity: string;
  typography: string;
  palette: string;
  outcome: string;
  related: string[];
};

const navItems = [
  ["About", "about"],
  ["Services", "services"],
  ["Work", "work"],
  ["Process", "process"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
] as const;

const services = [
  {
    number: "01",
    title: "Brand Identity Design",
    description: "Logos, typography, color systems, visual direction and guidelines built to make a brand unmistakable.",
    detail: "We turn a point of view into a complete visual language: from the first mark to the rules that keep every expression coherent.",
    tag: "Identity / Systems",
  },
  {
    number: "02",
    title: "Rebranding",
    description: "A considered refresh of identity and positioning that keeps the core vision in focus.",
    detail: "We find what is already valuable, remove what is holding it back, and build a more relevant system around the truth of the brand.",
    tag: "Strategy / Evolution",
  },
  {
    number: "03",
    title: "Logo Design",
    description: "Distinctive professional logos and symbols with the clarity to work at every size.",
    detail: "A logo should carry a point of view without asking for attention. We design marks that are simple, ownable and built to last.",
    tag: "Marks / Symbols",
  },
  {
    number: "04",
    title: "Website Design",
    description: "Responsive premium websites balancing beauty, usability and a decisive point of view.",
    detail: "We shape the page as an experience: hierarchy, rhythm, content, motion and conversion working as one considered composition.",
    tag: "Digital / Experience",
  },
  {
    number: "05",
    title: "Web Development",
    description: "Functional responsive sites and interactions that feel as precise as the design behind them.",
    detail: "From lean marketing sites to rich digital experiences, we build the front-end with performance, accessibility and craft in mind.",
    tag: "Build / Interaction",
  },
  {
    number: "06",
    title: "Graphic Design",
    description: "Posters, promotional graphics, banners and campaigns with a strong visual signature.",
    detail: "We make single moments of communication feel like part of a bigger world — clear enough to land, distinct enough to remember.",
    tag: "Campaigns / Editorial",
  },
  {
    number: "07",
    title: "Social Media Design",
    description: "Cohesive posts, content systems, covers and campaigns made for consistent digital presence.",
    detail: "We build repeatable design systems that let content move quickly without sacrificing the details people recognize as yours.",
    tag: "Content / Systems",
  },
  {
    number: "08",
    title: "Video Editing",
    description: "Promotional videos, reels and brand films with rhythm, restraint and visual intention.",
    detail: "Edit is a creative act. We find the pulse in the material and shape it into motion that earns attention rather than chasing it.",
    tag: "Motion / Cut",
  },
  {
    number: "09",
    title: "Creative Direction",
    description: "Visual strategy, concepts and a consistent brand experience from first thought to final frame.",
    detail: "We align the many decisions inside a brand — what it says, how it looks and how it behaves — around one clear ambition.",
    tag: "Direction / Ambition",
  },
  {
    number: "10",
    title: "Digital Brand Management",
    description: "A consistent digital presence and brand-focused content that keeps the system alive.",
    detail: "After launch, we help the identity stay coherent as the work grows: content guidance, creative upkeep and useful systems.",
    tag: "Continuity / Growth",
  },
];

const projects: Project[] = [
  {
    id: "noir",
    name: "NOIR",
    title: "Luxury Restaurant Website Concept",
    category: "Digital",
    descriptor: "An Experience Beyond Taste.",
    visual: "noir",
    overview: "A dark, typographic world for a restaurant where the atmosphere is part of the menu.",
    challenge: "Create a premium dining experience online without leaning on predictable luxury cues or over-styling the food.",
    direction: "Quiet confidence. Deep contrast. A pace that gives the details room to arrive.",
    approach: "We made the editorial voice the main ingredient: generous typography, tactile dark surfaces and a menu experience that feels closer to a programme than a list.",
    identity: "A precise wordmark with a soft-edged N counter, paired with a restrained set of atmospheric motifs.",
    typography: "Sharp grotesk headlines set against a high-contrast serif for the moments that need ceremony.",
    palette: "Ink, bone, warm brass and a trace of wine red.",
    outcome: "A concept for a digital front door that feels intentional from the first reservation to the last scroll.",
    related: ["CRIXMO STUDIO", "VANTAGE"],
  },
  {
    id: "vantage",
    name: "VANTAGE",
    title: "Gaming Media Brand Concept",
    category: "Identity",
    descriptor: "See Beyond the Game.",
    visual: "vantage",
    overview: "A modular identity for a gaming media voice built around sharp observation and culture-aware storytelling.",
    challenge: "Build a gaming brand with energy and authority without falling into neon, noise or visual sameness.",
    direction: "Signal over spectacle. A strong frame for a fast-moving world.",
    approach: "The system combines a crosshair-inspired V, condensed display type and flexible editorial modules that can move from feed to feature.",
    identity: "A directional V/X symbol that acts as both logo and navigational marker.",
    typography: "Compressed grotesk for headlines, humanist sans for analysis and captions.",
    palette: "Carbon, chalk and a high-voltage acid green used only as a signal.",
    outcome: "A focused media identity with enough tension to hold a daily content rhythm.",
    related: ["VELOCITY", "CRIXMO STUDIO"],
  },
  {
    id: "velocity",
    name: "VELOCITY",
    title: "Football Media Brand Concept",
    category: "Visual",
    descriptor: "See the Game Differently.",
    visual: "velocity",
    overview: "A movement-led media system that treats football as instinct, geometry and momentum.",
    challenge: "Make ambition and precision visible without borrowing the usual club, broadcast or betting language.",
    direction: "Every frame has forward motion. Every line earns its place.",
    approach: "Diagonal typography, cropped match logic and a flexible scoreline system give the brand a visual tempo across screen and print.",
    identity: "A kinetic V built from two meeting cuts — a mark that feels in motion even when still.",
    typography: "Wide grotesk display type with technical mono labels for data and time.",
    palette: "Off-white, black, cobalt signal and the green of a lit pitch.",
    outcome: "A confident editorial platform for football stories that want to look beyond the result.",
    related: ["VANTAGE", "NOIR"],
  },
  {
    id: "studio",
    name: "CRIXMO STUDIO",
    title: "Core Studio Identity",
    category: "Identity",
    descriptor: "Built to Reach the Glory.",
    visual: "studio",
    overview: "The living CRIXMO identity: an ownable C/X gesture, precise typography and a system made for ambition.",
    challenge: "Create a studio language that feels independent, premium and immediately recognizable without becoming decorative.",
    direction: "Hard edges, open space, a mark that behaves like a tool.",
    approach: "The C/X gesture becomes a navigation cue, a crop, a motion principle and a quiet signature across every touchpoint.",
    identity: "A geometric C interrupted by the crossing logic of X — a symbol for making and remaking.",
    typography: "A heavy neo-grotesk for declarations, paired with a calm text sans for explanation.",
    palette: "Obsidian, paper, concrete and one exact lime signal.",
    outcome: "A clear point of view for a studio that wants the work to be remembered, not the template.",
    related: ["NOIR", "VELOCITY"],
  },
];

const processSteps = [
  ["Discover", "We listen closely, ask better questions and find the real opportunity inside the brief."],
  ["Strategize", "We decide what the brand needs to say, how it should feel and where it must lead."],
  ["Conceptualize", "We explore the strongest visual territories and give the ambition a clear shape."],
  ["Design", "We build the identity, experience or content system with precision and momentum."],
  ["Refine", "We edit hard, test the details and make sure every decision earns its place."],
  ["Deliver", "We hand over a usable system with the clarity to keep moving after launch."],
] as const;

const faqs = [
  ["What is CRIXMO?", "CRIXMO is an independent creative digital studio focused on meaningful brand identities, digital experiences and visual direction."],
  ["What services do you offer?", "Brand identity, rebranding, logo design, website design, web development, graphic design, social media design, video editing, creative direction and digital brand management."],
  ["Do you provide rebranding?", "Yes. We can refresh an existing identity and positioning while protecting the parts of the brand that already matter."],
  ["Can you design a complete brand identity?", "Yes. A complete identity can include strategy, logo, typography, color, visual direction, guidelines and the first applications of the system."],
  ["Do you build websites?", "Yes. We design and develop responsive websites that balance a clear point of view with usable, accessible interactions."],
  ["Do you offer video editing?", "Yes. We edit promotional videos, reels and brand films with a focus on pacing, clarity and visual intention."],
  ["How does the process work?", "The process moves through Discover, Strategize, Conceptualize, Design, Refine and Deliver. The exact shape adapts to the project."],
  ["How can I start?", "Complete the inquiry form below with as much context as you have. It creates a brief you can download and send through your preferred channel."],
  ["What information do you need?", "A little about you, the brand or business, the service you are considering, timing, budget and what you would like the work to achieve."],
  ["How can I contact you?", "Use the inquiry form, WhatsApp, email, or the public CRIXMO Instagram to start a conversation."],
];

const insights = [
  ["Sample / Demo", "Strong branding is not about being louder", "Distinctiveness comes from making fewer, more deliberate decisions — and repeating the right ones until they become memory."],
  ["Sample / Demo", "When a rebrand should feel familiar", "The best rebrands do not erase the past. They find the living idea inside it and give that idea room to move."],
  ["Sample / Demo", "The quiet power of a memorable logo", "A mark becomes useful when it can hold meaning without needing to explain itself every time it appears."],
  ["Sample / Demo", "A digital presence is a point of view", "Websites, social feeds and motion are not separate stages. Together, they show how a brand thinks in public."],
  ["Sample / Demo", "The future of the creative studio", "Small, focused teams can move with both strategic depth and cultural speed when craft stays close to the decision."],
];

const categories: ProjectCategory[] = ["All", "Identity", "Digital", "Visual"];

function CrixmoMark({ large = false }: { large?: boolean }) {
  return (
    <span className={`crixmo-mark ${large ? "crixmo-mark--large" : ""}`} aria-hidden="true">
      <span className="mark-c">C</span>
      <span className="mark-slash">/</span>
      <span className="mark-x">X</span>
    </span>
  );
}

function ProjectArt({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={`project-art project-art--${project.visual} ${compact ? "project-art--compact" : ""}`} aria-hidden="true">
      <div className="art-grid" />
      {project.visual === "noir" && (
        <>
          <div className="noir-orb" />
          <span className="art-roman">NO / 01</span>
          <span className="art-vertical">AN EXPERIENCE BEYOND TASTE</span>
          <span className="art-word">NOIR</span>
        </>
      )}
      {project.visual === "vantage" && (
        <>
          <div className="vantage-cross"><span /><span /></div>
          <span className="art-word">VNTG</span>
          <span className="art-caption">MEDIA / SIGNAL / 24</span>
          <span className="art-corner">VIEW 01</span>
        </>
      )}
      {project.visual === "velocity" && (
        <>
          <div className="velocity-lines"><i /><i /><i /><i /></div>
          <span className="velocity-v">V</span>
          <span className="art-word">VEL / CITY</span>
          <span className="art-caption">90:00 +</span>
        </>
      )}
      {project.visual === "studio" && (
        <>
          <div className="studio-orbit"><CrixmoMark large /></div>
          <span className="art-word">CRIXMO</span>
          <span className="art-caption">INDEPENDENT / CREATIVE / STUDIO</span>
          <span className="art-corner">EST. NOW</span>
        </>
      )}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <span className="field-error" role="alert">{message}</span> : null;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showTop, setShowTop] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: FormStatus; text: string }>({ type: "idle", text: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    brand: "",
    service: "",
    budget: "",
    timeline: "",
    description: "",
    references: "",
    additional: "",
  });

  const visibleProjects = useMemo(
    () => filter === "All" ? projects : projects.filter((project) => project.category === filter),
    [filter],
  );

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || selectedProject ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, selectedProject]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    const requiredFields = [
      ["fullName", "Full name is required."],
      ["email", "Email is required."],
      ["brand", "Brand or business name is required."],
      ["service", "Please choose a service."],
      ["budget", "Please choose a budget range."],
      ["timeline", "Please choose a timeline."],
      ["description", "Tell us a little about the project."],
    ];
    requiredFields.forEach(([field, message]) => {
      if (!formData[field as keyof typeof formData].trim()) nextErrors[field] = message;
    });
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) nextErrors.email = "Enter a valid email address.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = document.querySelector<HTMLElement>(".field-error")?.previousElementSibling as HTMLElement | null;
      firstInvalid?.focus();
      setFormStatus({ type: "error", text: "Please review the highlighted fields before downloading your brief." });
      return;
    }

    const brief = [
      "CRIXMO® INQUIRY BRIEF",
      "======================",
      "",
      `Full name: ${formData.fullName}`,
      `Email: ${formData.email}`,
      `Brand / business: ${formData.brand}`,
      `Service: ${formData.service}`,
      `Budget: ${formData.budget}`,
      `Timeline: ${formData.timeline}`,
      "",
      "Project description",
      "-------------------",
      formData.description,
      "",
      "Reference links",
      "----------------",
      formData.references || "None provided",
      "",
      "Additional information",
      "----------------------",
      formData.additional || "None provided",
      "",
      "This brief was created on crixmo.studio. It has not been sent automatically.",
    ].join("\n");
    const url = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "crixmo-inquiry-brief.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setFormStatus({ type: "info", text: "Your inquiry brief was downloaded. It has not been sent automatically — please send the file through your preferred channel or share it via Instagram." });
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header ${menuOpen ? "site-header--open" : ""}`}>
        <button className="wordmark" type="button" onClick={() => scrollTo("home")} aria-label="CRIXMO home">
          <CrixmoMark />
          <span>CRIXMO<sup>®</sup></span>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <button className="header-cta" type="button" onClick={() => scrollTo("contact")}>
          Start a Project <ArrowUpRight size={15} strokeWidth={1.8} />
        </button>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div id="mobile-navigation" className="mobile-nav" aria-hidden={!menuOpen}>
          <div className="mobile-nav__top"><span>Navigate</span><span>00 / 06</span></div>
          {navItems.map(([label, id], index) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight size={18} /></a>)}
          <button type="button" className="mobile-nav__cta" onClick={() => scrollTo("contact")}>Start a Project <ArrowUpRight size={16} /></button>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero" aria-labelledby="hero-heading">
          <div className="hero__noise" aria-hidden="true" />
          <div className="hero__topline"><span>Independent creative studio</span><span>Based everywhere / working with intent</span></div>
          <div className="hero__art" aria-hidden="true">
            <div className="hero-x hero-x--one" /><div className="hero-x hero-x--two" /><div className="hero-ring" /><div className="hero-cut" />
            <span className="hero-art-label">C / X — 01</span><span className="hero-art-label hero-art-label--right">FORM FOLLOWS<br />AMBITION</span>
          </div>
          <div className="hero__content">
            <p className="eyebrow">CRIXMO® / CREATIVE STUDIO</p>
            <h1 id="hero-heading">WE CREATE.<br /><span>WE REDEFINE.</span><br />WE REACH<br /><em>THE GLORY.</em></h1>
            <div className="hero__bottom">
              <p className="hero__intro">An independent creative studio crafting distinctive identities, digital experiences, and visuals built to make brands stand out.</p>
              <div className="hero__actions"><button className="button button--light" type="button" onClick={() => scrollTo("work")}>Explore Our Work <ArrowDownRight size={17} /></button><button className="text-link text-link--light" type="button" onClick={() => scrollTo("contact")}>Start a Project <ArrowUpRight size={16} /></button></div>
            </div>
          </div>
          <div className="scroll-cue"><span className="scroll-cue__line" />Scroll to explore <ArrowDownRight size={14} /></div>
          <div className="hero__index">01 — 09</div>
        </section>

        <section id="about" className="section about-section">
          <div className="section-label reveal"><span>01</span><span>About CRIXMO</span></div>
          <div className="about-grid">
            <h2 className="display-heading reveal">WE TURN VISION<br /><span>INTO VISUAL</span><br />IMPACT.</h2>
            <div className="about-copy reveal reveal-delay-1"><p className="lead">CRIXMO is a creative digital studio focused on building meaningful brand identities and digital experiences. Through strategic thinking, design precision, and creative ambition, we help ideas become visually distinctive.</p><button className="circle-link" type="button" onClick={() => scrollTo("contact")} aria-label="Start a project"><ArrowDownRight size={22} /></button></div>
          </div>
          <div className="values-grid">
            {[["01", "Vision", "We look beyond what a brand is today to see what it can become next."], ["02", "Philosophy", "Less noise. More meaning. Every decision should make the idea clearer."], ["03", "Creative Standards", "Strong concepts, precise systems and a refusal to settle for the expected."], ["04", "Commitment to Quality", "We care about the last detail because the last detail is still part of the story."]].map(([number, title, copy], index) => <article className={`value-item reveal ${index > 0 ? "reveal-delay-1" : ""}`} key={title}><span className="value-item__number">{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </section>

        <section id="services" className="section services-section section--dark">
          <div className="section-label section-label--dark reveal"><span>02</span><span>What we do</span><span>10 disciplines / 01 point of view</span></div>
          <div className="services-header"><h2 className="display-heading display-heading--light reveal">THE WORK<br /><span>BEHIND THE</span><br />WORK.</h2><p className="section-aside section-aside--light reveal reveal-delay-1">We build the systems, stories and digital spaces that give ambition somewhere to go.</p></div>
          <div className="services-list">
            {services.map((service, index) => {
              const isOpen = expandedService === index;
              return <article className={`service-row reveal ${isOpen ? "service-row--open" : ""}`} key={service.number}>
                <button type="button" className="service-row__trigger" onClick={() => setExpandedService(isOpen ? null : index)} aria-expanded={isOpen}>
                  <span className="service-number">{service.number}</span><span className="service-title">{service.title}</span><span className="service-tag">{service.tag}</span><span className="service-icon">{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
                </button>
                <div className="service-row__detail"><p>{service.description}</p><p className="service-row__expanded">{service.detail}</p><button className="text-link text-link--light" type="button" onClick={() => scrollTo("contact")}>Discuss this service <ArrowUpRight size={15} /></button></div>
              </article>;
            })}
          </div>
          <div className="services-footer reveal"><span>Need something specific?</span><button className="button button--outline-light" type="button" onClick={() => scrollTo("contact")}>Start a Project <ArrowUpRight size={16} /></button></div>
        </section>

        <section id="work" className="section work-section">
          <div className="section-label reveal"><span>03</span><span>Selected work</span><span>Independent concept projects</span></div>
          <div className="work-header"><div><h2 className="display-heading reveal">MAKE IT<br /><span>WORTH A</span><br />SECOND LOOK.</h2></div><p className="section-aside reveal reveal-delay-1">A selection of self-initiated studies and the CRIXMO studio identity. Each project is an independent concept — not commissioned client work.</p></div>
          <div className="filter-bar reveal"><span>Filter by discipline</span><div className="filter-options">{categories.map((category) => <button className={filter === category ? "is-active" : ""} type="button" key={category} onClick={() => setFilter(category)} aria-pressed={filter === category}>{category}</button>)}</div></div>
          <div className="projects-grid">{visibleProjects.map((project, index) => <article className={`project-card project-card--${index === 0 ? "feature" : "standard"}`} key={project.id}><button className="project-card__button" type="button" onClick={() => setSelectedProject(project)} aria-label={`View ${project.name} project details`}><ProjectArt project={project} /><div className="project-card__meta"><div><span className="project-card__name">{project.name}</span><span className="project-card__title">{project.title}</span></div><ArrowUpRight size={20} /></div><p className="project-disclaimer">Independent Concept Project — not commissioned client work.</p></button></article>)}</div>
          <div className="work-footer reveal"><span>More concepts in progress</span><span className="work-footer__line" /><span>04 / ∞</span></div>
        </section>

        <section id="process" className="section process-section section--bone">
          <div className="section-label reveal"><span>04</span><span>Our process</span><span>Clear steps / considered outcomes</span></div>
          <div className="process-header"><h2 className="display-heading reveal">GOOD WORK<br /><span>HAS A</span><br />RHYTHM.</h2><p className="section-aside reveal reveal-delay-1">The process is structured enough to keep momentum, open enough to let the right idea in.</p></div>
          <div className="process-layout"><div className="process-tabs" role="tablist" aria-label="Six-step project process">{processSteps.map(([title], index) => <button className={`process-tab ${activeStep === index ? "is-active" : ""}`} type="button" role="tab" aria-selected={activeStep === index} key={title} onClick={() => setActiveStep(index)}><span>0{index + 1}</span><span>{title}</span><ArrowRight size={15} /></button>)}</div><div className="process-detail" role="tabpanel"><div className="process-detail__index">0{activeStep + 1} / 06</div><h3>{processSteps[activeStep][0]}</h3><p>{processSteps[activeStep][1]}</p><div className="process-detail__mark"><CrixmoMark large /></div><div className="process-detail__nav"><button type="button" onClick={() => setActiveStep((activeStep + processSteps.length - 1) % processSteps.length)} aria-label="Previous process step"><ArrowLeft size={18} /></button><button type="button" onClick={() => setActiveStep((activeStep + 1) % processSteps.length)} aria-label="Next process step"><ArrowRight size={18} /></button></div></div></div>
        </section>

        <section className="section why-section section--dark">
          <div className="section-label section-label--dark reveal"><span>05</span><span>Why CRIXMO</span><span>Purpose / Precision / Ambition</span></div>
          <div className="why-grid"><h2 className="display-heading display-heading--light reveal">DESIGN WITH<br /><span>PURPOSE.</span><br />EXECUTE WITH<br /><em>PRECISION.</em></h2><div className="why-copy reveal reveal-delay-1"><p className="lead lead--light">The ambition is high. The decisions are clear.</p><p>We bring strategic creativity, distinctive identities, premium standards, attention to detail, modern digital execution, consistent systems, clear communication and the appetite to make the work matter.</p><button className="button button--light" type="button" onClick={() => scrollTo("contact")}>Work with us <ArrowUpRight size={16} /></button></div></div>
          <div className="principles-grid">{["Strategic creativity", "Distinctive identities", "Premium standards", "Modern execution", "Consistent systems", "Clear communication"].map((item, index) => <div className="principle reveal" key={item}><span>0{index + 1}</span><strong>{item}</strong><Check size={15} /></div>)}</div>
        </section>

        <section id="faq" className="section faq-section">
          <div className="section-label reveal"><span>06</span><span>Questions, answered</span><span>Honest by default</span></div>
          <div className="faq-layout"><h2 className="display-heading reveal">NO MYSTERY.<br /><span>JUST GOOD</span><br />WORK.</h2><div className="faq-list reveal reveal-delay-1">{faqs.map(([question, answer], index) => { const isOpen = openFaq === index; return <div className={`faq-item ${isOpen ? "faq-item--open" : ""}`} key={question}><button type="button" onClick={() => setOpenFaq(isOpen ? null : index)} aria-expanded={isOpen}><span>{question}</span>{isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button><div className="faq-answer"><p>{answer}</p></div></div>; })}</div></div>
        </section>

        <section className="section insights-section section--bone">
          <div className="section-label reveal"><span>07</span><span>CRIXMO insights</span><span>Sample / demo content</span></div>
          <div className="insights-header"><h2 className="display-heading reveal">THOUGHTS<br /><span>IN THE</span><br />MARGINS.</h2><p className="section-aside reveal reveal-delay-1">A few working beliefs about building brands people can feel. These are sample/demo editorial cards — no fabricated authors or publication dates.</p></div>
          <div className="insights-grid">{insights.map(([label, title, copy], index) => <article className={`insight-card reveal ${index === 0 ? "insight-card--feature" : ""}`} key={title}><div className="insight-card__top"><span>{label}</span><ArrowUpRight size={18} /></div><h3>{title}</h3><p>{copy}</p><span className="insight-card__index">0{index + 1}</span></article>)}</div>
        </section>

        <section id="contact" className="section contact-section section--dark">
          <div className="section-label section-label--dark reveal"><span>08</span><span>Start a project</span><span>Make the first move</span></div>
          <div className="contact-heading"><h2 className="display-heading display-heading--light reveal">LET'S CREATE<br /><span>SOMETHING</span><br /><em>GREAT.</em></h2><p className="section-aside section-aside--light reveal reveal-delay-1">Tell us what you are building, what is not working yet, or where you want to go next.</p></div>
          <form className="inquiry-form reveal" onSubmit={handleSubmit} noValidate>
            <div className="form-intro"><span>Inquiry / 01</span><p>Share the essentials. We will take it from there.</p></div>
            <div className="form-grid">
              <label className="field"><span>Full name <b>*</b></span><input name="fullName" value={formData.fullName} onChange={handleChange} autoComplete="name" aria-invalid={Boolean(errors.fullName)} placeholder="Your name" />{errors.fullName && <FieldError message={errors.fullName} />}</label>
              <label className="field"><span>Email <b>*</b></span><input name="email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" aria-invalid={Boolean(errors.email)} placeholder="you@yourbrand.com" />{errors.email && <FieldError message={errors.email} />}</label>
              <label className="field"><span>Brand / business name <b>*</b></span><input name="brand" value={formData.brand} onChange={handleChange} autoComplete="organization" aria-invalid={Boolean(errors.brand)} placeholder="The name on the door" />{errors.brand && <FieldError message={errors.brand} />}</label>
              <label className="field"><span>Service <b>*</b></span><select name="service" value={formData.service} onChange={handleChange} aria-invalid={Boolean(errors.service)}><option value="">Choose a service</option>{services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}</select>{errors.service && <FieldError message={errors.service} />}</label>
              <label className="field"><span>Budget <b>*</b></span><select name="budget" value={formData.budget} onChange={handleChange} aria-invalid={Boolean(errors.budget)}><option value="">Choose a range</option>{["Under $50", "$50–$100", "$100–$250", "$250+", "Not sure yet"].map((item) => <option key={item}>{item}</option>)}</select>{errors.budget && <FieldError message={errors.budget} />}</label>
              <label className="field"><span>Timeline <b>*</b></span><select name="timeline" value={formData.timeline} onChange={handleChange} aria-invalid={Boolean(errors.timeline)}><option value="">Choose a timeline</option>{["ASAP", "Within 1 week", "Within 1 month", "Flexible"].map((item) => <option key={item}>{item}</option>)}</select>{errors.timeline && <FieldError message={errors.timeline} />}</label>
              <label className="field field--full"><span>Project description <b>*</b></span><textarea name="description" value={formData.description} onChange={handleChange} rows={5} aria-invalid={Boolean(errors.description)} placeholder="What are you trying to create, change or make clearer?" />{errors.description && <FieldError message={errors.description} />}</label>
              <label className="field field--full"><span>Reference links</span><input name="references" value={formData.references} onChange={handleChange} placeholder="Websites, Instagram profiles, moodboards..." /></label>
              <label className="field field--full"><span>Additional information</span><textarea name="additional" value={formData.additional} onChange={handleChange} rows={3} placeholder="Anything else we should know?" /></label>
            </div>
            <div className="form-submit"><p>There is no automatic send on this form. A valid submission creates a downloadable inquiry brief so you can review it and share it intentionally.</p><button className="button button--light" type="submit"><Download size={16} /> Download inquiry brief <ArrowUpRight size={16} /></button></div>
            {formStatus.text && <div className={`form-status form-status--${formStatus.type}`} role="status"><span>{formStatus.type === "error" ? <X size={16} /> : <Check size={16} />}</span>{formStatus.text}</div>}
          </form>
          <div className="contact-strip reveal">
            <div><span className="contact-strip__label">WhatsApp</span><a href="https://wa.me/923163792933" target="_blank" rel="noreferrer"><span aria-hidden="true">WA</span> 0316 3792933 <ArrowUpRight size={16} /></a></div>
            <div><span className="contact-strip__label">Email</span><a href="mailto:abdulhadibajwa411@gmail.com"><span aria-hidden="true">@</span> abdulhadibajwa411@gmail.com <ArrowUpRight size={16} /></a></div>
            <div><span className="contact-strip__label">Instagram</span><a href="https://www.instagram.com/studio.crixmo/" target="_blank" rel="noreferrer"><Instagram size={16} /> @studio.crixmo <ArrowUpRight size={16} /></a></div>
            <div><span className="contact-strip__label">Availability</span><p>Open to the right kind of ambition.</p></div>
          </div>
        </section>

        <section className="closing-statement"><CrixmoMark large /><p>BUILT WITH VISION.<br />DESIGNED TO REACH<br /><span>THE GLORY.</span></p><button className="circle-link circle-link--light" type="button" onClick={() => scrollTo("home")} aria-label="Back to top"><ArrowUpRight size={22} /></button></section>
      </main>

      <footer className="site-footer"><div className="footer-top"><button className="wordmark wordmark--footer" type="button" onClick={() => scrollTo("home")}><CrixmoMark /><span>CRIXMO<sup>®</sup></span></button><p>Reach the glory.</p><button className="footer-top__back" type="button" onClick={() => scrollTo("home")}>Back to top <ArrowUpRight size={15} /></button></div><div className="footer-grid"><div><span className="footer-label">Navigate</span>{navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div><div><span className="footer-label">Services</span>{services.slice(0, 5).map((service) => <button type="button" key={service.title} onClick={() => scrollTo("services")}>{service.title}</button>)}</div><div><span className="footer-label">More services</span>{services.slice(5).map((service) => <button type="button" key={service.title} onClick={() => scrollTo("services")}>{service.title}</button>)}</div><div className="footer-aside"><span className="footer-label">Contact</span><a href="https://wa.me/923163792933" target="_blank" rel="noreferrer"><span aria-hidden="true">WA</span> 0316 3792933 <ArrowUpRight size={15} /></a><a href="mailto:abdulhadibajwa411@gmail.com"><span aria-hidden="true">@</span> abdulhadibajwa411@gmail.com <ArrowUpRight size={15} /></a><a href="https://www.instagram.com/studio.crixmo/" target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram <ArrowUpRight size={15} /></a><p>Start a conversation via WhatsApp, email, or Instagram.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} CRIXMO®</span><span>Independent creative studio</span><span>Built with vision. Designed to reach the glory.</span></div></footer>

      {showTop && <button className="back-to-top" type="button" onClick={() => scrollTo("home")} aria-label="Back to top"><ArrowUpRight size={18} /></button>}

      {selectedProject && <div className="project-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}><div className="project-modal__panel" role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={21} /></button><div className="modal-hero"><ProjectArt project={selectedProject} /><div className="modal-hero__label"><span>Independent Concept Project</span><span>Not commissioned client work</span></div></div><div className="modal-content"><div className="modal-content__heading"><span>{selectedProject.category} / 0{projects.findIndex((project) => project.id === selectedProject.id) + 1}</span><h2 id="project-modal-title">{selectedProject.name}</h2><p>{selectedProject.title}</p></div><div className="modal-content__intro"><p className="modal-descriptor">{selectedProject.descriptor}</p><p>{selectedProject.overview}</p></div><div className="modal-details"><div><span>Creative challenge</span><p>{selectedProject.challenge}</p></div><div><span>Creative direction</span><p>{selectedProject.direction}</p></div><div><span>Design approach</span><p>{selectedProject.approach}</p></div></div><div className="modal-gallery"><ProjectArt project={selectedProject} compact /><ProjectArt project={{ ...selectedProject, visual: selectedProject.visual === "velocity" ? "vantage" : selectedProject.visual === "noir" ? "studio" : "velocity" }} compact /></div><div className="modal-details modal-details--last"><div><span>Identity</span><p>{selectedProject.identity}</p></div><div><span>Typography</span><p>{selectedProject.typography}</p></div><div><span>Palette</span><p>{selectedProject.palette}</p></div><div><span>Conceptual outcome</span><p>{selectedProject.outcome}</p></div></div><div className="modal-related"><span>Related projects</span><div>{selectedProject.related.map((name) => <button type="button" key={name} onClick={() => setSelectedProject(projects.find((project) => project.name === name) ?? null)}>{name} <ArrowUpRight size={15} /></button>)}</div></div><button className="button button--dark modal-cta" type="button" onClick={() => { setSelectedProject(null); scrollTo("contact"); }}>Start a project <ArrowUpRight size={16} /></button></div></div></div>}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  BookOpen,
  Braces,
  Code2,
  Download,
  Globe2,
  Layers3,
  Mail,
  MessageCircle,
  GitBranch,
  Microscope,
  Network,
  PenTool,
  Rocket,
  Send,
  Sparkles,
  Store,
  Terminal,
  User,
  X,
} from "lucide-react";
import "./App.css";

const profile = {
  name: "Eng. Ahmed Attia Tolbah",
  email: "aatia0527@gmail.com",
  github: "https://github.com/Ahmed-233-hue",
  linkedin: "", // حط رابط LinkedIn هنا لو عندك، وهيظهر لوحده
  whatsapp: "https://wa.me/201096359320",
  cv: "", // حط ملف الـ CV في فولدر public وكتب هنا مثلاً "/cv.pdf"، والزرار هيظهر لوحده
};

const techStack = ["React", "TypeScript", "JavaScript", "CSS", "Figma", "Git"];

const extraProgrammingCards = [
  {
    name: "TypeScript",
    level: 85,
    icon: Braces,
    detail: {
      ar: "كود آمن بأنواع واضحة وأقل أخطاء.",
      en: "Safer code with clear types and fewer errors.",
    },
  },
  {
    name: "CSS / Tailwind",
    level: 88,
    icon: PenTool,
    detail: {
      ar: "واجهات متجاوبة بتفاصيل بصرية دقيقة.",
      en: "Responsive interfaces with precise visual detail.",
    },
  },
  {
    name: "Git & GitHub",
    level: 90,
    icon: GitBranch,
    detail: {
      ar: "إصدارات منظمة ومراجعة وتعاون جماعي.",
      en: "Organized versions, reviews, and team collaboration.",
    },
  },
  {
    name: "Figma",
    level: 80,
    icon: PenTool,
    detail: {
      ar: "من التصميم للمقاسات والمكونات والكود.",
      en: "From design to layout, components, and code.",
    },
  },
  {
    name: "REST APIs",
    level: 82,
    icon: Network,
    detail: {
      ar: "ربط واجهات البيانات بواجهات المستخدم.",
      en: "Connecting application data to user interfaces.",
    },
  },
  {
    name: "Vercel",
    level: 85,
    icon: Rocket,
    detail: {
      ar: "نشر سريع ومراقبة الإصدارات بسهولة.",
      en: "Fast deployment and straightforward release monitoring.",
    },
  },
];

const projects = [
  {
    number: "01",
    name: "BreastPath AI",
    className: "project-image--breastpath",
    icon: <Microscope size={64} strokeWidth={1.1} />,
    category: {
      ar: "مشروع أكاديمي · كشف مبكر لسرطان الثدي",
      en: "Academic project · Early breast cancer detection",
    },
    description: {
      ar: "واجهة ويب لرفع صور الأنسجة (Histopathology) وعرض النتيجة والتقارير، ضمن مشروع للكشف المبكر عن سرطان الثدي بالذكاء الاصطناعي.",
      en: "A web interface for uploading histopathology images and reviewing results and reports, part of an AI project for early breast cancer detection.",
    },
    status: { ar: "قيد التطوير", en: "In development" },
    tags: ["React", "Vite", "AI"],
    filter: ["web", "ai"],
    link: "", // رابط المشروع لما يجهز (GitHub أو رابط مباشر)
  },
  {
    number: "02",
    name: "SmartSystem",
    className: "project-image--smartsystem",
    icon: <Store size={64} strokeWidth={1.1} />,
    category: { ar: "نظام إدارة للمحلات", en: "Shop management system" },
    description: {
      ar: "نظام إدارة للمحلات بواجهة عربية (RTL) تدعم الوضع الفاتح والداكن والموبايل، مع لوحة تحكم واحدة تجمع أنواع المحلات المختلفة.",
      en: "A shop management system with an Arabic-first (RTL) interface, light and dark modes, mobile support, and one dashboard for different kinds of shops.",
    },
    status: { ar: "قيد التطوير", en: "In development" },
    tags: ["React", "RTL", "Dashboard"],
    filter: ["web", "dashboard"],
    link: "",
  },
  {
    number: "03",
    name: "Study Platform",
    className: "project-image--study",
    icon: <BookOpen size={64} strokeWidth={1.1} />,
    category: { ar: "منصة مذاكرة بالذكاء الاصطناعي", en: "AI study platform" },
    description: {
      ar: "موقع يحوّل الملاحظات وملفات PDF إلى بطاقات مراجعة (Flashcards) واختبارات قصيرة بالذكاء الاصطناعي.",
      en: "A website that turns notes and PDFs into flashcards and quizzes using AI.",
    },
    status: { ar: "قيد التطوير", en: "In development" },
    tags: ["React", "Vite", "AI"],
    filter: ["web", "ai"],
    link: "",
  },
];

const translations = {
  ar: {
    role: "مطور واجهات أمامية",
    availability: "متاح لمشاريع جديدة",
    navWork: "أعمالي",
    navAbout: "عنّي",
    navProgramming: "البرمجة",
    navContact: "تواصل معي",
    filterAll: "الكل",
    filterWeb: "واجهات ويب",
    filterAi: "ذكاء اصطناعي",
    filterDashboard: "لوحات تحكم",
    intro: "من الفكرة",
    introAccent: "للتجربة.",
    subtitle:
      "أبني واجهات ويب سريعة، واضحة، ومصممة بعناية. أحوّل الأفكار المعقدة إلى تجارب رقمية بسيطة وممتعة باستخدام React.",
    seeWork: "شاهد أعمالي",
    contact: "ابدأ مشروعًا",
    cv: "حمّل السيرة الذاتية",
    viewProject: "زيارة المشروع",
    copyEmail: "نسخ الإيميل",
    copied: "تم النسخ ✓",
    whatsappLabel: "تواصل عبر واتساب",
    heroNote: "واجهة مدروسة. تجربة أسرع.",
    scroll: "اكتشف المزيد",
    experienceLabel: "سنوات خبرة",
    projectLabel: "مشاريع قيد التطوير",
    technologyLabel: "تقنيات حديثة",
    workEyebrow: "مختارات من أعمالي",
    workTitle: "أفكار، صارت",
    workAccent: "تجارب.",
    aboutEyebrow: "أهلًا، أنا مطور واجهات",
    aboutTitle: "الكود الجيد يُشعرك أن كل شيء في مكانه.",
    aboutText:
      "أهتم بالتفاصيل التي تصنع الفرق: بنية سهلة التطوير، تفاعلات طبيعية، وأداء يظل سريعًا على كل جهاز. أعمل من التصميم الأولي حتى آخر لمسة قبل الإطلاق.",
    capabilities: "ما أقدّمه",
    focusItems: [
      ["تطوير الواجهات", "تجارب React مرنة ومهيأة للنمو"],
      ["الأنظمة والتصميم", "مكونات متناسقة يسهل إعادة استخدامها"],
      ["الأداء والإتاحة", "السرعة وسهولة الوصول من البداية"],
    ],
    techLabel: "أدواتي اليومية",
    contactEyebrow: "لديك فكرة؟",
    contactTitle: "لنجعلها حقيقية.",
    contactText: "أخبرني عمّا تعمل عليه، ولنبدأ من هناك.",
    footerNote: "مصمم ومطوّر بعناية.",
    backToTop: "العودة للأعلى",
    projectLink: "التقنيات المستخدمة",
    codeTitle: "مستعرض الكود",
    codeFile: "ahmed.js",
    blogEyebrow: "المجلة التقنية",
    blogTitle: "أفكار من رحلتي البرمجية",
    testimonialsEyebrow: "آراء العملاء",
    testimonialsTitle: "الكلمة للناس الذين عملنا معهم",
    programmingEyebrow: "قسم البرمجة",
    programmingTitle: "أفكر بالكود قبل أن أكتب الواجهة",
    programmingText:
      "أبني استخدامًا واضحًا مع بنية قابلة للتوسع، وأبدأ من المنطق والمكونات ثم أصقل التجربة بصريًا.",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formSubject: "الموضوع",
    formMessage: "رسالتك",
    formSubmit: "إرسال الرسالة",
    formSent: "فتح تطبيق البريد للإرسال",
  },
  en: {
    role: "FRONTEND DEVELOPER",
    availability: "Available for new projects",
    navWork: "Work",
    navAbout: "About",
    navProgramming: "Programming",
    navContact: "Contact",
    filterAll: "All",
    filterWeb: "Web",
    filterAi: "AI",
    filterDashboard: "Dashboards",
    intro: "From idea",
    introAccent: "to experience.",
    subtitle:
      "I build fast, thoughtful web interfaces. Turning complex ideas into clear, delightful digital experiences with React.",
    seeWork: "Explore my work",
    contact: "Start a project",
    cv: "Download CV",
    viewProject: "View project",
    copyEmail: "Copy email",
    copied: "Copied ✓",
    whatsappLabel: "Chat on WhatsApp",
    heroNote: "Thoughtful UI. Faster experiences.",
    scroll: "Scroll to explore",
    experienceLabel: "Years learning",
    projectLabel: "Projects in development",
    technologyLabel: "Modern technologies",
    workEyebrow: "A selection of work",
    workTitle: "Ideas made",
    workAccent: "tangible.",
    aboutEyebrow: "A little about me",
    aboutTitle: "Good code feels like everything is in its place.",
    aboutText:
      "I care about the details that make a difference: maintainable foundations, intuitive interactions, and performance that stays fast on every device. From the first design pass to the final detail before launch.",
    capabilities: "What I bring",
    focusItems: [
      ["Frontend development", "Flexible React experiences built to grow"],
      ["Systems & design", "Consistent components made to be reused"],
      ["Performance & access", "Speed and accessibility from day one"],
    ],
    techLabel: "Tools of the trade",
    contactEyebrow: "Have an idea?",
    contactTitle: "Let’s make it real.",
    contactText: "Tell me what you’re working on. We can start there.",
    footerNote: "Designed and built with care.",
    backToTop: "Back to top",
    projectLink: "Built with",
    codeTitle: "Code preview",
    codeFile: "ahmed.js",
    blogEyebrow: "Tech journal",
    blogTitle: "Notes from my development journey",
    testimonialsEyebrow: "Client testimonials",
    testimonialsTitle: "What people say about working together",
    programmingEyebrow: "Programming",
    programmingTitle: "I think about code before shaping the interface",
    programmingText:
      "I build clear interactions with scalable structure, starting with logic and components before refining the visual experience.",
    formName: "Name",
    formEmail: "Email",
    formSubject: "Subject",
    formMessage: "Your message",
    formSubmit: "Send message",
    formSent: "Opening your email app",
  },
};

function App() {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem("language");
      return saved === "en" || saved === "ar" ? saved : "ar";
    } catch {
      return "ar";
    }
  });
  const isArabic = language === "ar";
  const copy = translations[language];
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    try {
      localStorage.setItem("language", language);
    } catch {
      // التخزين غير متاح، مفيش مشكلة
    }
  }, [isArabic, language]);

  const [activeSection, setActiveSection] = useState("");
  const [copied, setCopied] = useState(false);
  const [projectFilter, setProjectFilter] = useState("all");
  const [codeProject, setCodeProject] = useState(null);
  const [formStatus, setFormStatus] = useState("");
  const progressRef = useRef(null);

  const filteredProjects =
    projectFilter === "all"
      ? projects
      : projects.filter((project) =>
          Array.isArray(project.filter)
            ? project.filter.includes(projectFilter)
            : project.filter === projectFilter,
        );

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = data.get("subject") || "Portfolio contact";
    const body = `${isArabic ? "الاسم" : "Name"}: ${data.get("name")}\n${isArabic ? "البريد" : "Email"}: ${data.get("email")}\n\n${data.get("message")}`;
    setFormStatus(copy.formSent);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (window.scrollY < 200) setActiveSection("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = [
      "work",
      "about",
      "programming",
      "journal",
      "testimonials",
      "contact",
    ]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = document.querySelectorAll(
      ".section-heading, .project, .about-visual, .about-copy, .programming-heading, .programming-card, .contact-content",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => {
      item.classList.add("reveal");
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);

  const handleHeroPointerMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${y * -4}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 5}deg`);
  };

  const resetHeroTilt = (event) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <main>
      <div className="header-bar">
        <header className="site-header" id="top">
          <a className="wordmark" href="#top" aria-label={profile.name}>
            <span className="wordmark-icon" aria-hidden="true">
              &lt;/&gt;
            </span>
            <span className="wordmark-name">{profile.name}</span>
          </a>
          <nav
            className="main-nav"
            aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
          >
            <a
              href="#work"
              className={activeSection === "work" ? "is-active" : undefined}
            >
              {copy.navWork}
            </a>
            <a
              href="#about"
              className={activeSection === "about" ? "is-active" : undefined}
            >
              {copy.navAbout}
            </a>
            <a
              href="#programming"
              className={
                activeSection === "programming" ? "is-active" : undefined
              }
            >
              {copy.navProgramming}
            </a>
            <a
              href="#journal"
              className={activeSection === "journal" ? "is-active" : undefined}
            >
              {copy.blogEyebrow}
            </a>
            <a
              href="#testimonials"
              className={
                activeSection === "testimonials" ? "is-active" : undefined
              }
            >
              {copy.testimonialsEyebrow}
            </a>
            <a
              href="#contact"
              className={activeSection === "contact" ? "is-active" : undefined}
            >
              {copy.navContact}
            </a>
          </nav>
          <button
            className="language-toggle"
            type="button"
            onClick={() => setLanguage(isArabic ? "en" : "ar")}
            aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
          >
            <Globe2 size={16} strokeWidth={1.8} />
            <span>{isArabic ? "EN" : "عربي"}</span>
          </button>
        </header>
        <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      </div>

      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" />
            {copy.availability}
          </div>
          <p className="hero-role">{copy.role}</p>
          <h1 id="hero-title">
            {copy.intro}
            <br />
            <span>{copy.introAccent}</span>
          </h1>
          <p className="hero-description">{copy.subtitle}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              {copy.seeWork}
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </a>
            <a className="button button-text" href="#contact">
              {copy.contact}
              <Arrow size={17} strokeWidth={1.8} />
            </a>
            {profile.cv && (
              <a className="button button-text" href={profile.cv} download>
                {copy.cv}
                <Download size={17} strokeWidth={1.8} />
              </a>
            )}
          </div>
          <a className="scroll-cue" href="#work">
            <span className="scroll-icon">
              <ArrowDown size={14} />
            </span>
            {copy.scroll}
          </a>
        </div>
        <div
          className="hero-visual"
          aria-label={copy.heroNote}
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={resetHeroTilt}
        >
          <img
            className="hero-photo"
            src="/images/me.jpg"
            alt={
              isArabic
                ? "أحمد عطية، مطور واجهات أمامية"
                : "Ahmed Attia, frontend developer"
            }
          />
          <div className="hero-photo-shade" />
          <div className="hero-code" aria-hidden="true">
            <span className="code-dots">
              <i />
              <i />
              <i />
            </span>
            <span>
              <b>const</b> craft = <em>&quot;with care&quot;</em>
            </span>
            <span>
              <b>build</b>(ideas)
              <Asterisk size={15} />
            </span>
          </div>
          <div className="hero-index">
            <span>01</span>
            <span>/</span>
            <span>03</span>
          </div>
          <div className="hero-caption">
            <Sparkles size={15} />
            {copy.heroNote}
          </div>
        </div>
        <div className="hero-stats" aria-label="Portfolio statistics">
          <div>
            <strong>2+</strong>
            <span>{copy.experienceLabel}</span>
          </div>
          <div>
            <strong>{projects.length}</strong>
            <span>{copy.projectLabel}</span>
          </div>
          <div>
            <strong>9+</strong>
            <span>{copy.technologyLabel}</span>
          </div>
        </div>
      </section>

      <section
        className="work-section section-shell"
        id="work"
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">
              <span>01</span>
              {copy.workEyebrow}
            </p>
            <h2 id="work-title">
              {copy.workTitle} <span>{copy.workAccent}</span>
            </h2>
          </div>
          <span className="heading-spark" aria-hidden="true">
            <Asterisk size={31} strokeWidth={1.25} />
          </span>
        </div>
        <div
          className="project-filters"
          role="group"
          aria-label={isArabic ? "فلترة المشاريع" : "Filter projects"}
        >
          {[
            ["all", copy.filterAll],
            ["web", copy.filterWeb],
            ["ai", copy.filterAi],
            ["dashboard", copy.filterDashboard],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={projectFilter === value ? "is-active" : undefined}
              onClick={() => setProjectFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <article className="project" key={project.number}>
              <div className={`project-image ${project.className}`}>
                <div className="project-art" aria-hidden="true">
                  {project.icon}
                </div>
                <span className="concept-tag">
                  <span />
                  {project.status[language]}
                </span>
                <span className="project-number">{project.number}</span>
                <button
                  className="project-open project-code-button"
                  type="button"
                  onClick={() => setCodeProject(project)}
                  aria-label={`${copy.codeTitle}: ${project.name}`}
                >
                  <Terminal size={18} />
                </button>
              </div>
              <div className="project-heading">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.category[language]}</p>
                </div>
                <Code2
                  className="project-code-icon"
                  size={19}
                  strokeWidth={1.5}
                />
              </div>
              <p className="project-description">
                {project.description[language]}
              </p>
              <div className="project-tags" aria-label={copy.projectLink}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="about-section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="about-inner section-shell">
          <div className="about-visual">
            <img
              src="/images/me.jpg"
              alt={
                isArabic
                  ? "أحمد عطية، مطور واجهات أمامية"
                  : "Ahmed Attia, frontend developer"
              }
              loading="lazy"
            />
            <div className="about-stamp">
              <Layers3 size={19} strokeWidth={1.5} />
              <span>
                CRAFT
                <br />
                MEETS CODE
              </span>
            </div>
          </div>
          <div className="about-copy">
            <p className="section-eyebrow">
              <span>02</span>
              {copy.aboutEyebrow}
            </p>
            <h2 id="about-title">{copy.aboutTitle}</h2>
            <p className="about-description">{copy.aboutText}</p>
            <div className="capabilities">
              <h3>{copy.capabilities}</h3>
              {copy.focusItems.map(([title, detail], index) => (
                <div className="capability" key={title}>
                  <span className="capability-index">0{index + 1}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{detail}</p>
                  </div>
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </div>
              ))}
            </div>
            <div className="tech-stack">
              <span className="tech-label">{copy.techLabel}</span>
              <div className="tech-list">
                {techStack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="programming-section"
        id="programming"
        aria-labelledby="programming-title"
      >
        <div className="programming-inner section-shell">
          <div className="programming-heading">
            <div>
              <p className="section-eyebrow">
                <span>03</span>
                {copy.programmingEyebrow}
              </p>
              <h2 id="programming-title">{copy.programmingTitle}</h2>
              <p>{copy.programmingText}</p>
            </div>
            <div className="programming-code" aria-hidden="true">
              <span className="programming-code-dots">
                <i />
                <i />
                <i />
              </span>
              <code>
                <b>const</b> stack = <em>["React", "Vite"]</em>;
              </code>
            </div>
          </div>
          <div className="programming-grid">
            {[
              isArabic
                ? [
                    "React & Vite",
                    "مكونات قابلة لإعادة الاستخدام وحالة تطبيق واضحة.",
                  ]
                : [
                    "React & Vite",
                    "Reusable components and predictable application state.",
                  ],
              isArabic
                ? [
                    "JavaScript",
                    "منطق نظيف، عمليات قابلة للاختبار، وتجربة خالية من المفاجآت.",
                  ]
                : [
                    "JavaScript",
                    "Clean logic, testable interactions, and predictable behavior.",
                  ],
              isArabic
                ? [
                    "Responsive UI",
                    "واجهات مرنة تعمل جيدًا على الكمبيوتر والموبايل.",
                  ]
                : [
                    "Responsive UI",
                    "Flexible interfaces that work across desktop and mobile.",
                  ],
            ].map(([title, detail], index) => (
              <article className="programming-card" key={title}>
                <span>0{index + 1}</span>
                <Terminal size={21} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
            {extraProgrammingCards.map((skill, index) => {
              const SkillIcon = skill.icon;
              return (
                <article
                  className="programming-card skill-card"
                  key={skill.name}
                >
                  <span>0{index + 4}</span>
                  <SkillIcon size={21} strokeWidth={1.6} />
                  <h3>{skill.name}</h3>
                  <p>{skill.detail[language]}</p>
                  <div
                    className="skill-level"
                    role="progressbar"
                    aria-label={`${skill.name}: ${skill.level}%`}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow={skill.level}
                  >
                    <span style={{ width: `${skill.level}%` }} />
                  </div>
                  <strong>{skill.level}%</strong>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="journal-section section-shell"
        id="journal"
        aria-labelledby="journal-title"
      >
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">
              <span>04</span>
              {copy.blogEyebrow}
            </p>
            <h2 id="journal-title">{copy.blogTitle}</h2>
          </div>
        </div>
        <div className="journal-grid">
          {[0, 1, 2].map((index) => (
            <article className="journal-card" key={index}>
              <span className="journal-index">0{index + 1}</span>
              <div>
                <p>
                  {isArabic
                    ? ["React", "التصميم", "الأداء"][index]
                    : ["React", "UI Design", "Performance"][index]}
                </p>
                <h3>
                  {isArabic
                    ? [
                        "كيف أبني واجهات أسهل في الصيانة",
                        "تفاصيل صغيرة تصنع تجربة أفضل",
                        "تحسين React بدون تعقيد",
                      ][index]
                    : [
                        "Building interfaces that are easier to maintain",
                        "Small details that improve an experience",
                        "Simplifying React performance",
                      ][index]}
                </h3>
              </div>
              <span className="journal-date">2026</span>
            </article>
          ))}
        </div>
      </section>

      <section
        className="testimonials-section"
        id="testimonials"
        aria-labelledby="testimonials-title"
      >
        <div className="section-shell">
          <p className="section-eyebrow">
            <span>05</span>
            {copy.testimonialsEyebrow}
          </p>
          <h2 id="testimonials-title">{copy.testimonialsTitle}</h2>
          <div className="testimonial-grid">
            {[
              isArabic
                ? "كان التواصل سريعًا، والتنفيذ أدق مما توقعت."
                : "Communication was fast and the result was more precise than expected.",
              isArabic
                ? "حولفنا فكرة معقدة لواجهة واضحة وسهلة الاستخدام."
                : "They turned a complex idea into a clear and easy-to-use interface.",
              isArabic
                ? "اهتمام ممتاز بالتفاصيل والأداء، مع تجربة مناسبة للموبايل."
                : "Excellent attention to detail and performance, with a great mobile experience.",
            ].map((quote, index) => (
              <article className="testimonial-card" key={quote}>
                <User size={24} strokeWidth={1.5} />
                <blockquote>“{quote}”</blockquote>
                <p>
                  {isArabic
                    ? ["عميل مشروع", "مستخدم المنصة", "شريك تطوير"][index]
                    : [
                        "Project client",
                        "Platform user",
                        "Development partner",
                      ][index]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="contact-section section-shell"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="contact-topline">
          <p className="section-eyebrow">
            <span>06</span>
            {copy.contactEyebrow}
          </p>
          <Mail size={21} strokeWidth={1.5} />
        </div>
        <div className="contact-content">
          <h2 id="contact-title">{copy.contactTitle}</h2>
          <p>{copy.contactText}</p>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label>
              <span>{copy.formName}</span>
              <input name="name" type="text" required autoComplete="name" />
            </label>
            <label>
              <span>{copy.formEmail}</span>
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label className="contact-form-wide">
              <span>{copy.formSubject}</span>
              <input name="subject" type="text" required />
            </label>
            <label className="contact-form-wide">
              <span>{copy.formMessage}</span>
              <textarea name="message" rows="5" required />
            </label>
            <button className="contact-submit contact-form-wide" type="submit">
              {copy.formSubmit}
              <Send size={16} />
            </button>
            {formStatus && (
              <p className="form-status contact-form-wide" role="status">
                {formStatus}
              </p>
            )}
          </form>
          <a className="contact-link" href={`mailto:${profile.email}`}>
            <span>{profile.email}</span>
            <span className="contact-link-icon">
              <ArrowUpRight size={21} />
            </span>
          </a>
          <div className="social-links">
            <a href={profile.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            <button type="button" onClick={copyEmail}>
              {copied ? copy.copied : copy.copyEmail}
            </button>
          </div>
        </div>
        <div className="contact-decoration" aria-hidden="true">
          <Asterisk size={164} strokeWidth={0.75} />
        </div>
      </section>

      <footer className="site-footer section-shell">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-icon" aria-hidden="true">
            &lt;/&gt;
          </span>
          <span className="wordmark-name">{profile.name}</span>
        </a>
        <p>
          {copy.footerNote} <span>© {new Date().getFullYear()}</span>
        </p>
        <a className="back-to-top" href="#top" aria-label={copy.backToTop}>
          <span>{copy.backToTop}</span>
          <ArrowUp size={14} />
        </a>
      </footer>
      {codeProject && (
        <div
          className="code-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCodeProject(null);
          }}
        >
          <section
            className="code-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="code-modal-title"
          >
            <header>
              <div>
                <span className="code-modal-icon">
                  <Terminal size={17} />
                </span>
                <div>
                  <p>{copy.codeTitle}</p>
                  <h2 id="code-modal-title">{copy.codeFile}</h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCodeProject(null)}
                aria-label={isArabic ? "إغلاق" : "Close"}
              >
                <X size={19} />
              </button>
            </header>
            <pre>
              <code>{`const project = {
  name: "${codeProject.name}",
  stack: ${JSON.stringify(codeProject.tags)},
  status: "${codeProject.status[language]}"
};

export default function ahmed() {
  return build(project);
}`}</code>
            </pre>
          </section>
        </div>
      )}
      <a
        className="whatsapp-float"
        href={profile.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.whatsappLabel}
      >
        <MessageCircle size={24} strokeWidth={1.8} />
      </a>
    </main>
  );
}

export default App;

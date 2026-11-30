import { User } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-6 pt-4 pb-12">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <User className="w-5 h-5 text-accent" aria-hidden="true" />
          <h2 id="about-heading" className="font-display text-3xl md:text-4xl text-foreground">About Me</h2>
        </div>
        <div className="space-y-6 font-body text-muted-foreground leading-relaxed">
          <p>
            I'm Alena Nikolskaia, based in Zurich. Over 13 years across Big Four external financial audit, Fortune 500 corporate finance, and technical accounting advisory — with deep expertise in finance and accounting. In parallel, I build AI products: some at the intersection of finance and AI, others in women's health and beyond.
          </p>
          <p>
            Currently, I'm a Senior Manager at{" "}
            <a href="https://kpmg.com/ch/en.html" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4 font-medium">KPMG Switzerland</a>, working in{" "}
            <a href="https://kpmg.com/ch/en/services/audit/accounting-advisory-corporates.html" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">Accounting Advisory Services</a>
            . I advise corporates at CFO and board level on their most complex financial reporting challenges — GAAP conversions, IPO readiness, M&A accounting, and the implementation of new accounting standards. My work covers the full scope of strategic finance — from complex transaction analysis to standing up entire finance functions. Alongside this, I develop AI solutions for accounting workflows and present on AI in accounting at KPMG client events.
          </p>
          <p>
            Before KPMG, I spent five years at{" "}
            <a href="https://www.hitachienergy.com/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4 font-medium">Hitachi Energy</a>, where I led a global US GAAP-to-IFRS conversion across 120+ entities in 62 countries, interpreted complex transactions, managed financial reporting and controlling, drove finance transformation initiatives including S/4HANA and Tagetik implementations, and educated financial controllers worldwide on accounting updates and new standards. Driven by my passion for product thinking and AI, I also pioneered the development of an internal AI accounting chatbot there.
          </p>
          <p>
            I started my career at KPMG and over eight years grew from auditor to manager — beginning in Moscow, and after Russia's annexation of Crimea relocating to Bristol, then Zurich, earning my ACCA qualification and Swiss Audit License along the way.
          </p>
          <p>
            When I see a problem, I build a solution — usually that same weekend. I vibe-code: I get an idea and just make it. At KPMG I built accounting tools to work through complex reporting questions I was facing with clients. I built an autonomous AI agent to map how the AI product landscape is evolving and to practise agent engineering end-to-end. Then an ETH course planner for my own MAS MTEC degree — it recommends courses based on your background and career goals — which classmates picked up and now use too. And then Womanie — a personal project that grew from my own experience, where I explore AI and women's health in my free time for the love of building.
          </p>
          <p>
            After going through my own fertility challenges, I started tinkering with a better women's health experience in my spare time. That's how{" "}
            <a href="https://womanie.info/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">
              Womanie
            </a>
            {" "}was born — a non-commercial passion project where I act as product owner end-to-end, shaping the roadmap and building it hands-on, from AI-powered cycle tracking to secure medical document management.
          </p>
          <p>
            I grew up in Russia during the turbulent 1990s and early 2000s — a time that forged my resilience and ambition early on. Each step built on the last: chemistry at high school sharpened my analytical rigour, sociology at university taught me to see systems and patterns in human behaviour, finance gave me the technical foundation I needed, and working in PR and product management alongside my studies fed my creative and entrepreneurial instincts. Then came years of external financial audit across three countries — with overtime and professional accounting exams in parallel — giving me a deep understanding of the finance function from every angle. Now, with machine learning and AI, I'm combining all of it into what I do next.
          </p>
          <p>
            I hold a BSc in Finance from the Higher School of Economics and an MSc in Sociology from Lomonosov Moscow State University. In 2024, I completed a{" "}
            <a href="https://inf.ethz.ch/continuing-education/CAS-AIS.html" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">CAS in Artificial Intelligence and Software Development</a> at ETH Zurich, and I'm currently pursuing an{" "}
            <a href="https://mas-mtec.ethz.ch/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">MAS in Management, Technology & Economics (MTEC)</a> there — expected to finish in 2027.
          </p>
          <p>
            On a personal note — I'm happily engaged to{" "}
            <a href="https://maxbuckley.ai" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">
              Max Buckley
            </a>
            , my biggest supporter and favourite person to brainstorm with. He's an AI researcher here in Zurich — we actually met at an AI meetup, and since then we've been travelling all over the world together to the best ML conferences, from{" "}
            <a href="https://neurips.cc/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">NeurIPS</a> to{" "}
            <a href="https://www.oxfordml.school/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">OXML</a> to{" "}
            <a href="https://2026.appliedmldays.org/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">AMLD</a> and beyond. We share a love for building things and exploring ideas, and I honestly can't imagine doing any of this without him.
          </p>
          <p>
            I'm passionate about civic engagement — I co-founded{" "}
            <a href="https://www.futurerussia.ch/en" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-foreground transition-colors underline underline-offset-4">Future Russia CH</a>, a Swiss association amplifying anti-war voices from the Russian diaspora. I'm always interested in conversations about how technology can drive meaningful change.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

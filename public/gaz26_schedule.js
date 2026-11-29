const SESSION_DESC = {
  "opening remarks": "Eric Anderegg, Co-Founder of GenAI Zürich & GenAI London, sets the stage for two days of applied generative AI in the historic Volkshaus Zürich. He outlines what to expect across multiple tracks, from enterprise use cases and deep tech talks to startup pitches, hands-on workshops, and the GenAI Zürich Award Ceremony.",
  "switzerland hosting": "My talk will explain why Switzerland will host the next global AI Summit, what the summit aims to achieve, and how the GenAI community can contribute.",
  "open ml ecosystem": "Building with open-source AI models has a lot of benefits: it ensures privacy, gives the application owner control and transparency over the model lifecycle, and cuts costs at scale. In this talk, I will go through the state of open AI, workflows, tooling, and more for building with open models.",
  "apertus": "This presentation introduces Apertus, a fully transparent large language model initiative developed through collaboration between EPFL, ETH Zürich, and CSCS, representing a significant public-sector response to the concentration of AI development within private corporations. The initiative demonstrates how public research institutions can develop competitive language models while adhering to stringent ethical standards, including training exclusively on public data with copyright compliance and supporting over 1,000 languages.",
  "winning ai use cases": "Which AI use cases should we focus on to get high probability of success and good ROI? We will discuss criteria that have proven decisive in successful AI use cases. We'll dive deeper on a single use case shaping up to be the 'killer app' of AI in 2026: AI for Software/Product Development Lifecycle (AI-DLC).",
  "scaling ai agents": "As organisations move past the initial excitement of Generative AI, they face a sobering reality: while building a single AI agent is easy, scaling agentic systems to deliver true enterprise impact is remarkably difficult. Most organisations have moved fewer than 30% of their GenAI experiments into production. Discover how a secure LLM Mesh and robust AgentOps practices can help you cross the gap into full-scale enterprise AI transformation.",
  "prototype to production": "As organizations evolve from digital to AI-native, data serves as the foundation for innovation. This session will explore how Cloudera can help your organization accelerate AI deployment to production, without compromising performance, accuracy, or security.",
  "clawdie dies": "MCP adoption is accelerating, but many agent systems still misuse it. We explore code mode, where models generate small programs that call tools directly in a sandbox, dramatically reducing context overhead while improving multi-step accuracy. We introduce mcpc, an open-source universal CLI client for MCP. In a live demo, we'll orchestrate multiple MCP servers and turn interactions into reusable scripts.",
  "interactive ai agents": "AI agents offer new possibilities for automating work in enterprises, but their adoption is often limited by constraints around security, governance, system integration, reliability, and operational complexity. This talk discusses common challenges, shares practical lessons from real deployments, and includes a demo of the Unit8 GPT Wizard.",
  "ai value first": "AI rarely fails due to the algorithms, but because organization focuses on the technology instead of measurable outcomes. We share a value-first approach proven in the Swiss market that ensures measurable business impact rather than prototypes. Our method combines clear business goals, sector-specific insights, and pragmatic hands-on engineering.",
  "scaling genai lufthansa": "While 95% of AI pilots fail, we present a case study from the 5% that succeed. Lufthansa Group's Digital Hangar successfully scaled SkAI—a production-grade GenAI Hub. Moving to enterprise readiness required solving governance, seamless integration, and adoption that drove 75% user uptake. 25% of users save 4–8 hours weekly on routine tasks.",
  "shadow ai": "Following the rapid rise of autonomous AI agents in 2025, the enterprise security landscape is undergoing a critical transformation. Shadow AI—the unsanctioned use of AI tools by employees—creates a dangerous visibility gap. Effective defense requires automatic detection of unknown assets, cross-domain data correlation, and rigorous management of non-human identities.",
  "predicting attacks": "Europe is no longer facing random cyber attacks. We are facing coordinated, state-sponsored operations now powered by AI. We demonstrate how AI can detect early indicators of ransomware and advanced threats by learning attack patterns and correlating telemetry, predicting attacks before impact.",
  "architecture of trust": "A brilliant AI model is only as reliable as the data powering it. The biggest hurdles to GenAI aren't the algorithms — they are fragmented data, security risks, and hallucinations. Learn why bringing AI to your data — not the other way around — is the only way to build secure, scalable, and production-ready applications at speed.",
  "future of ai discovery": "Generative AI has led to an explosion of content creation. Yet discovering relevant content online is becoming increasingly difficult. This talk introduces a shift from AI generation to real-time perception: AI systems that continuously interpret user behavior and context as they evolve within a session, moving beyond static personalization toward moment-by-moment intelligence.",
  "what the 1980s got right": "Before LLMs, the 1980s had Decision Support Systems and Knowledge Engineering—both asking the right question from opposite directions. Both fell short because the technology wasn't ready. 40 years later, as organizations experience issues with raw AI, the lessons of the 1980s are coming back into focus. Reliable AI isn't about better prompts. It's about engineering knowledge.",
  "redefining industrial reliability": "Reshape Systems SA, a CERN spin-off, addresses safety challenges with an AI-driven SaaS platform for comprehensive risk analysis. Leveraging generative and explainable AI, the platform automates hazard assessments and ensures full transparency for expert oversight, delivering up to 80% savings in manpower.",
  "when ai and human created": "Imagine you're into playing instruments and producing music, but lacking decades of practice. As a personal project, I bridged that gap leveraging GenAI. The result is Windlereye, a fictional alternative rock band with over 100 songs. I'll share my hybrid workflow and the workarounds for vocal consistency, artifacts, and instability.",
  "fulterer burkart": "Shows how Raiffeisen moves from GenAI pilots to real business impact with three value levers – DEPLOY, EMPOWER and REINVENT. We highlight how AI is embedded into everyday work, how a GenAI Empowerment Program upskills employees, and how complex processes can be redesigned end-to-end using agentic, rapid prototyping approaches.",
  "beyond the pilot data strategy": "As foundation models commoditize, the real differentiator is how well you connect them to your own data and workflows. Avolta and D ONE share hard-won lessons from consolidating data in a Lakehouse-as-a-Service architecture, enabling employees with internal copilots, and building focused business agents on proprietary data.",
  "reinventing industries genai": "The talk outlines how generative AI enables Credura's intelligent insurance advisor, showcasing Intelligent Document Understanding, AI-Generated Recommendation Narratives, and a client-centric approach. S-PRO touches on how software development is being impacted by Claude Code and other new GenAI tools.",
  "trustworthy ai regulated": "We are drowning in AI demos that dazzle in the moment but fail in production. The biggest bottleneck for GenAI adoption in 2026 isn't intelligence or latency — it's trust. A real case of Oxagile's 20+ years of engineering experience converted into a trustworthy solution for a regulated Swiss organization.",
  "award ceremony": "The GenAI Zürich Award Ceremony celebrates the most outstanding contributions in applied generative AI across Europe. Winners announced across five tracks – Rising Innovators, Impact Achievers, Enterprise Transformers, Community Spotlight, and AI's Choice. In a first for any European AI conference, the AI's Choice award is evaluated entirely by leading foundation models.",
  "studyond": "Every year, millions of thesis projects are written across Europe — each one at the intersection of academic depth and real-world relevance. Yet almost none reaches industry. Studyond uses semantic matching and AI agents to translate business challenges into structured topics, serving clients including Swiss Post, CERN, PwC, and Nespresso.",
  "balingo": "Balingo combines control, usability, and measurable quality in regulated multilingual language operations. Its term-first architecture detects mandatory terminology through exact matching, fuzzy matching, and grammatical variants before generation, then validates preservation post-generation.",
  "ai productivity healthcare": "Healthcare professionals spend significant time on administrative work including documentation, coding, and handling fragmented data. The solution supports professionals before, during, and after consultations through pre-charting, documentation, and coding, reducing paperwork while increasing patient attention.",
  "adaptive sovereign translator": "Businesses worldwide spend USD 31.7 bn on translation every year with uncertain data protection. Supertext's sovereign LLM-based translator integrates 3,000+ professional linguists, offering verification within 8 minutes and reducing translation spend by 64%.",
  "provenance lab": "When hundreds of people contribute to a consultation and AI distills their input into conclusions, something invisible happens. Provenance Lab traces how ideas travel from contributors to AI outputs, surfacing distortions and false consensus through transparent evidence trails.",
  "reinventing enterprise responsible": "PMI decided early that automation shouldn't simply expedite broken processes. The ambition centers on rebuilding business operations with AI fundamentally integrated—when enterprises transition from running AI projects to operating as genuinely AI-powered organizations.",
  "scaling intelligence syngenta": "Syngenta built Austyn, processing 2.5 billion tokens daily, grounded in trusted enterprise data connected to SAP and Databricks. The platform features code interpretation, Microsoft 365 integration, and visual guidance tools utilizing energy-efficient AWS Graviton processors.",
  "hidden cost": "Quality Assurance has ballooned into massive liability costing millions and stalling deployment at financial institutions. The session explores shifting from manual work to human-supervised AI agents delivering automation speed with expert oversight.",
  "ai journey zkb": "ZKB's presentation outlines its Artificial Intelligence strategy development and implementation, focusing on technology, people, governance, and real-world applications, reflecting on lessons learned and next steps.",
  "hyper personalization banking": "Citadele discovered three common challenges shaping banking's future: strengthening Business-IT collaboration, unlocking greater data availability, and choosing between slow solo innovation or faster collaborative progress. The presentation demonstrates AI-driven hyper-personalization's tangible business impact.",
  "human ethics side": "Culture can break or make any strategy and resists change. The session addresses bringing organizational culture on the AI journey, identifying skills ensuring future success, and consequences of neglecting human and ethical elements.",
  "future nervous system": "Something fundamental is changing. Organizations are evolving from passive transaction processors to proactive partners—and Agentic AI is the force driving that transformation. Intelligent systems replace rigid processes with natural communication and anticipatory needs recognition.",
  "intelligence layer financial": "Financial institutions face a paradox: more data and tools yet stuck in pilot mode. Opus bridges this gap through enterprise AI orchestration, transforming prompts into end-to-end automated processes.",
  "operating model matters": "Ninety-five percent of AI initiatives fail to deliver value at scale—not because companies picked the wrong model, but because they bolted new technology onto old ways of working. Success requires redesigning work itself rather than layering AI atop existing processes.",
  "agentic claims": "Designing and delivering the first Agentic AI-native claims-handling platform across three companies and five countries. The talk addresses how Agentic AI changes process design, product architecture, governance, and orchestrating multiple specialized agents while ensuring safety and regulatory compliance.",
  "ai concierge": "The AI Concierge simplifies agents' lives by analyzing third-party car insurance contracts and securities account statements, instantaneously creating counter offers or investment proposals.",
  "context first ai systems": "The session explores context-first AI architectures where retrieval, memory, metadata, and workflow logic ground LLMs appropriately. Building blocks include context engineering, vector search, structured context injection, guardrails, and adaptive memory.",
  "personal productivity reimagining work": "$285B was wiped from legal and finance tech almost overnight when foundation model companies started competing directly with their own customers. The presentation outlines AI adoption evolution from individual productivity through full agentic workflows, covering tech investments and avoiding LLM lock-in.",
  "chatbots in minutes": "GenAI promises to transform how organizations work—but turning that promise into secure, scalable, real-world solutions is often harder than it seems. Migros created a flexible, enterprise-grade chatbot platform enabling teams to create assistants in minutes without compromising security or governance.",
  "agentic ai ikea": "The session explains IKEA's application of Agentic AI within its 80-year-old supply chain organization, the challenges of historically grown supply chains, implementation approaches, and key learnings from the project.",
  "agentic fashion": "When a customer asks 'What should I wear to an 80s themed party?' they navigate a complex intersection of cultural context, personal aesthetic, and functional requirements. Zalando leverages generative AI to bridge unstructured queries with structured catalog logic, translating subjective moments into precise recommendations.",
  "illusion of intent": "Anthropomorphic language—assigning human verbs to probabilistic systems—creates an Illusion of Intent representing governance hazards. Precise, de-anthropomorphized language acts as a firewall for ethical safety and improves collaboration between Legal, Tech, and Product teams.",
  "conscious humans lead": "Many organizations accelerate GenAI initiatives yet struggle moving beyond pilots safely. The core problem isn't technology but human judgment quality, ethical awareness, and decision structures. Safe scaling begins with humans understanding implications and recognizing blind spots.",
  "ai infrastructure you control": "Relying on black-box AI APIs often means trading data sovereignty and cost control for convenience. This session provides a practical blueprint for architecting a private, sovereign Model-as-a-Service platform using powerful open-source models.",
  "sovereign ai stack": "A US president had Microsoft block European accounts without warning in April 2025. 92% of European enterprise AI still runs on US infrastructure. True 'architectural sovereignty' means your hardware, your building, your data, your AI never leaving your infrastructure. Live open-source launch achieving 83% median cost reduction versus cloud equivalents.",
  "talking to your data": "Anyone in your organization could ask a complex business question in plain language and get a governed, interpreted answer in seconds. Building open-source MCP servers that connect to enterprise data, transform natural language into SQL, execute queries, and generate dashboards, entirely in the open.",
  "constraining ai until it works": "Agents say 'done' when the code is broken. Engineers spend more time debugging AI output than shipping. Proposes combining opinionated execution, reactive computation, and sound static analysis to restore deterministic confidence to AI-generated code.",
  "business superintelligence": "Superintelligence as sophisticated orchestration of autonomous, collaborating AI agents. Business Superintelligence: a practical reality where an ecosystem of agents understands a company's strategy, data, and services as intimately as a human coworker. Shares architectural choices and hard-won lessons from retail deployments.",
  "building the trust stack": "System design issues and inter-agent misalignment account for over 76% of all failures in multi-agent systems. Presents a four-layer 'trust stack' addressing agent discovery, zero-trust federation, verifiable semantics, and secure workspace delegation.",
  "llms fail on excel": "Examines how LLMs handle complex financial spreadsheets with challenges like merged headers, fund-level dividers, sparse layouts, cross-table references, and multi-step calculations. Accuracy declines sharply as spreadsheet complexity increases. Dependable Excel extraction requires hybrid systems combining robust parsing, schema-aware retrieval, and deterministic computation.",
  "migrating complex systems": "Over 10,000 SAP BW systems face end-of-support by 2030. Multi-agent systems reverse-engineer legacy platforms, construct knowledge graphs of thousands of interdependent objects, and autonomously generate complete modernized systems. A three-phase framework—Reverse, Rethink, Rebuild—compressing years of work into months.",
  "end of tool hopping": "Teams still jump between tools, duplicate work, and struggle to trust their data. Agent-driven architectures like MCP enable unified experience across enterprise systems.",
  "geneva 2027 ai summit": "Invite-only roundtable focusing on Switzerland's approach to the Geneva AI Summit 2027. Discussion threads include identifying Swiss strengths, mapping urgent international stakeholder needs, and developing concrete tools as Swiss contributions.",
  "bitter lesson search": "Rich Sutton's 'bitter lesson': general methods leveraging computation always win over clever hand-designed systems. RAG is a patchwork of human-engineered heuristics. SID's agentic search model, trained end-to-end with reinforcement learning, replaces the entire RAG stack with a single model that reasons, retrieves, and iterates autonomously.",
  "5% club": "95% of AI pilots never reach production. This hands-on workshop puts you inside the escape. Teams work through real-world scenarios mirroring where most AI initiatives stall: the successful demo that never gets an owner, the pilot with great metrics but no adoption. At any point, teams can play a Joker Card for straight advice.",
  "systems of action": "Enterprises have long relied on systems of record optimized for capturing 'what happened'. These human-centric architectures create barriers for agentic AI. This session explores the shift to systems of action, where an intelligence layer augments existing systems with agent-generated insights for faster, smarter decisions.",
  "zero to agentic": "Using Cloudera AI Agent Studio, we demonstrate how to build and deploy a fully functional AI agent in just 10 minutes. Connect agents to enterprise data, define multi-step reasoning workflows, and integrate with existing data services—all while maintaining security and governance.",
  "beyond conversational ai": "Generative AI is only as valuable as the structure behind it. In this workshop, we dive into the visual tools within Dataiku to build Autonomous Agents—AI workers designed to follow complex business rules, safely access enterprise data via the LLM Mesh, and execute multi-step tasks.",
  "fixing cold start": "Most recommender systems perform until they encounter something new. Cold start is often treated as a data sparsity issue, but in practice it is a representation problem. We cover approaches from basic content features to dense representations and semantic identifiers, and show how Albatross incorporates richer item representations.",
  "apex workshop": "Maximize your learning with this hands-on workshop for executives, product managers, and founders. In a condensed 50-minute sprint, your team will build a minimal working prototype with Claude Code. No prior coding or AI expertise needed!",
  "ai without the effort": "What if you could bridge the gap between a business idea and a working AI application in minutes? See how Snowflake Cortex acts as your 'AI Co-pilot,' allowing you to go from a simple question to a functional workspace using just natural language. The 'Zero-to-Hero' Workflow: a single prompt generates a full analysis notebook.",
  "reliable agents for analytics": "Dive deep into the world of Agentic Analytics with Veezoo. Participants will get an exclusive look at Veezoo in action with a live demo, experiencing firsthand how to model the semantics and knowledge of your business and get trusted answers from data.",
  "feed your ai agents": "AI agents are only as useful as the data and tools they can access. Learn how to give your AI agents superpowers by connecting them to real-world web data using MCP and Apify's Agent Skills. You'll connect an AI agent to Apify's MCP server and write your own custom skill. Bring your laptop with an AI coding tool installed.",
  "agentic ai in action": "Participants experience how a real business process can be fully automated within one hour using agentic AI. The audience selects a process to be built live—e.g., a loan approval workflow in banking or a source-to-contract process in procurement. Designed and implemented end-to-end in real time.",
  "ai coding assistants transform": "AI coding assistants are rapidly becoming part of modern software engineering, but their real impact varies dramatically. We'll break down the most effective use cases, common pitfalls, and the engineering practices that matter most when adopting AI at scale—from documentation standards to modular architecture to collaborative review workflows.",
  "voice first ux": "Fifty minutes. Empty scaffold to live URL. An AI that speaks, listens, and thinks—built from scratch in front of you. We live-code a voice survey app: real-time audio over WebRTC, a conversational AI interviewer, and structured insights generated the moment the last question is answered.",
  "genai in banking": "An invite-only roundtable for senior leaders from banks and financial institutions. Discuss real deployment experiences, regulatory constraints, data governance challenges, and strategies for scaling from pilots to enterprise-wide adoption—all under Chatham House rules.",
  "genai in insurance": "An invite-only roundtable for insurance executives and innovation leaders exploring how GenAI transforms underwriting, claims processing, fraud detection, and customer engagement. Share what's working, what isn't, and how to build the business case for scaling.",
  "genai in retail": "An invite-only roundtable for retail and e-commerce leaders. From personalised recommendations and AI-generated content to demand forecasting and supply chain optimisation. Discuss ROI measurement and balance automation with brand authenticity.",
  "intelligence bomb": "Not a single day goes by without a new record investment in AI. The unit of measurement is no longer billions, but trillions. Mastering AI is the most significant quantum leap since the atomic bomb. Does the future belong to American and Chinese tech giants? There is an alternative. Sovereign, collaborative, efficient and ethical. Submitting is not an option.",
  "robot renaissance": "Humanity stands at a turning point: machines and GenAI will soon outperform us in many routine and complex tasks. Kaufmann reframes robots as tools and insists we design them to augment humans. He sketches a future where every person works with several humanoid or software agents. Switzerland can lead by building reliable, privacy-preserving GenAI systems.",
  "reachy mini": "Large language models can reason and hold conversations. But they remain trapped behind screens. Reachy Mini is an open and developer-friendly robot designed to explore embodied AI. Speech-to-speech pipelines, local inference, and modular backends allow Reachy Mini to move beyond scripted demos and into responsive, real-world interaction.",
  "demystifying humanoid robots": "Humanoid robots and Physical AI seem to be coming into our lives any moment. At the same time, adoption beyond pilot projects is scarce. How ready are humanoids to enter our homes and industry? We'll look into how we teach AI models to control robot bodies and identify how to extract the most value of Physical AI today.",
  "google deepmind ai stack": "The landscape of generative AI is evolving rapidly. We will explore the latest advancements in the Gemini family of models, focusing on image generation and agentic features. Whether you're looking to integrate open models like Gemma or leverage enterprise-grade APIs, you'll leave with a clear understanding.",
  "beyond genai scaling global": "Seamless communication is the key to unlocking global markets. Companies face a crucial dilemma: general GenAI solutions produce generic text that dilutes brand nuance and mistranslates terminology. We'll explore how purpose-built language models generate context-aware translations. DeepL's approach: from text APIs to real-time voice translation.",
  "when ai runs the campaign": "Generative AI is transforming marketing, but in most organizations it's disconnected tools. Groupe Mutuel and elaboratum share a fully agentic marketing campaign workflow: a system of specialized AI agents collaborating across the entire campaign lifecycle. The system generated assets across seven languages and multiple channels using simulated customer personas.",
  "designing ai with humans": "Why do we trust a brand? Not because of the technology it uses, but because it consistently delivers on its promise. The real transformation happens when companies reshape workflows with AI and agent systems. But with greater autonomy comes a key question: where must humans stay in the loop? Practical design patterns for human-AI collaboration.",
  "computer use autonomous": "Generative AI has changed how we interact with computers through language. The next step is AI that can use computers to complete real tasks. H Company's CPO shares the shift: from AI assistants to systems that can understand interfaces, navigate software, and execute real tasks. Concrete examples of AI automating workflows.",
  "10m bug": "Every enterprise AI coding workflow has the same hidden flaw—when something goes wrong, nobody can explain what happened. DOTBOT, an open-source autonomous coding framework, brings genuine engineering discipline: every decision is captured in version-controlled audit logs. Planning is separated from execution. Ambiguity is escalated to humans before a line of code is written.",
  "ethics of genai": "GenAI creates ethical opportunities and ethical risks. Concrete solutions include human rights-based data-based systems (HRBDS) and an International Data-Based Systems Agency (IDA) at the UN. Both proposals enjoy support from UN Secretary General Guterres, the Dalai Lama, Pope Francis, and Sam Altman.",
  "search apis": "AI agents need to access the live web—but traditional search wasn't built for them. Microsoft retired Bing Search APIs; Google offers search exclusively through Gemini. For developers building on open or multi-model architectures, neither is an option. Exa is building its own neural search index from scratch rather than wrapping legacy engines.",
  "no sovereignty without opensource": "True AI sovereignty requires open foundations. Closed, foreign-controlled models create dependency—open models deliver transparency, local control, and data sovereignty. Open-source AI isn't a philosophical preference but a strategic imperative. Showcases NVIDIA's Nemotron 3 model as a concrete example.",
  "big swiss ai secret": "From generative AI transforming software development to advanced AI systems powering industry, defense, and public services, the mission for Europe is clear: AI sovereignty is no longer a political slogan, it is an economic, technological, and security imperative.",
  "from gpt to agent orchestration": "Many organizations experiment with AI through chatbots but struggle to scale impact. This session shows how ZF's Innovation Lab moves from ad-hoc AI to orchestrated agent-based systems. Participants learn the maturity path from simple GPT usage to agent orchestration and AI-native innovation.",
  "ai to design in cad": "What happens when an AI learns to design? Raven, an AI-driven CAD tool, revealed unexpected possibilities and limitations. See how Raven accelerates exploration, elevates decision-making, and reshapes the early stages of architectural work. Imagine a future where designers and AI collaborate to unlock ideas once out of reach.",
  "ai adoption manufacturing": "Integrating AI into established manufacturing processes without disrupting workflows at SFS Group.",
  "stop prompting start engineering": "93% of developers say AI makes them more productive. Yet 91% of organizations report no impact on the top line. That gap isn't a model problem—it's a systems problem. Four techniques: Specs, Steering, Skills, and SOPs. Teams getting the most from AI are engineering the system around the model—not just the prompts.",
  "most predictable error": "In legal AI, impressive demos are easy to produce—reliable systems are not. High-stakes AI requires a gold standard: structured data, annotated samples, and systematic benchmarking against human experts. With agentic AI, many control steps can be accelerated, but transparency about output quality remains: precision and error rates must be measurable.",
  "legal challenges agentic": "Agentic AI systems are moving beyond passive tools. They can make decisions, initiate actions, and negotiate with limited human intervention. This raises fundamental legal questions about liability, contract formation, and data protection. The session identifies key points where legal exposure typically arises and provides concrete governance guidance.",
  "demo to data room": "Investors are signing responsible AI commitments flowing downstream into term sheets, board expectations, and the data room. The question is no longer whether you care about responsible AI—it's whether your organisation is structurally built to evidence it. Outlines a minimum viable responsible AI governance architecture.",
  "gen ai in the news": "Generative AI is beginning to reshape how news is created, translated, verified, and delivered. Reuters approaches GenAI as both a technological enabler and a responsibility-critical capability. The talk highlights key design choices: where GenAI delivers clear value, where it must be constrained, and how human editorial judgment remains central.",
  "ai against hate speech": "Hate speech spreads unabated across social media platforms, often overwhelming voluntary counter-speech. This presentation addresses these challenges with a methodologically sound approach supplemented by AI—not to automate the conversation, but to assist in formulating precise, empathetic, and effective responses.",
  "sonova genai journey": "At Sonova, we are adopting GenAI in Hearing Aid R&D workflows, starting with grassroots initiatives in software development and expanding into broader use cases. Introducing GenAI in medical-device R&D requires careful consideration of security, quality, safety, and intellectual property.",
  "driving ai value sme": "For SMEs, the reality isn't about infinite R&D budgets—it's about limited resources, short ROI expectations, and a 'fully booked' workforce. How do you move from 'doing the right thing' to 'doing things right'? Strategies to push participation across departments, secure internal budgets, and track adoption with limited manpower.",
  "inclusive teams slaying bias": "Biased GenAI products stifle innovation, from flawed data to homogenous teams missing real-world blind spots. How do you build diverse teams that catch biases early and deliver superior products? Diverse teams are your edge in GenAI success.",
  "data chaos cognitive enterprise": "In a world of fragmented data, true intelligence doesn't come from bigger models, but from smarter, domain-aware ones. Domain-optimized Small Language Models harmonize data, processes, and decisions across complex architectures. Learn how SLMs evolve into intelligent agents that strengthen architecture and drive coherence at scale.",
  "zurich airport responsible ai": "Zurich Airport is exploring how AI-driven and autonomous solutions can be introduced responsibly in a highly regulated environment. The session focuses on practical progress: strengthening digital foundations, clarifying governance, and ensuring compliance, safety, and transparency. A realistic perspective on moving from isolated experiments to structured AI.",
  "evidence based hiring": "Traditional executive search remains largely relationship-driven and under-digitised. Tagliabue & Partners and thirty3 built a platform that automates batch CV screening and generates client-ready longlist decks with structured, evidence-based candidate evaluations—demonstrating how GenAI can transform high-stakes talent decisions.",
  "scalable ai adoption": "You've invested. The tools are deployed. But only 15% of your employees actually use AI productively. 74% of companies see zero ROI—not because the technology fails, but because they're ignoring the critical 70%: people and processes. See how partners went from 15% to 85% adoption in under 6 months.",
  "from principles to practice": "Ethics frameworks for AI are everywhere—but they rarely help people make decisions. We're building a platform that translates complex questions into structured, searchable guidance at the point of decision-making. Responsible innovation needs operational tools, not just better intentions.",
  "ai responsibly in war": "Move fast and break things. At the ICRC, breaking things means putting the lives of the most vulnerable at high risk. Learn how this 160-year-old humanitarian organisation developed its AI policy, embedding principles of humanity, impartiality, neutrality and independence while fostering accountable, responsible innovation.",
  "ai for refugee protection": "Global displacement is rising, placing unprecedented pressure on humanitarian systems. UNHCR Innovation is operationalizing AI across four strategic pillars: protection and service delivery, humanitarian decision making, organizational efficiency, and oversight and planning. Grounded in responsible governance and human rights safeguards.",
  "gran turismo sophy": "Mastering Gran Turismo requires more than following a racing line. An autonomous agent must simultaneously master complex real-time car physics, execute high-speed tactical decisions, and adhere to strict racing etiquette. Using deep reinforcement learning, GT Sophy learned to control cars at the absolute limits of physical friction while racing fairly. Featured in Nature magazine, now enjoyed by millions of players.",
  "document intelligence": "Every organisation produces documents it cannot afford to get wrong. Thesify is a Swiss-made document intelligence platform where every AI contribution is visible, attributed, and reversible. Authors stay in control, organisations can audit every edit, and AI becomes a transparent collaborator rather than an opaque shortcut.",
  "pilots to production swisper": "Enterprises are piloting AI chatbots, but most projects stall at FAQ and RAG. An agentic execution layer that turns your APIs and workflows into domain agents, adds persistent memory, and provides observability, replay, and regression testing so teams can ship changes with control.",
  "saas sprawl to savings": "Software spend is large, but the data is fragmented across contracts, finance, IT, and usage systems. GenAI becomes a decision layer on top of existing tools—turning data into savings opportunities, renewal briefings, and governance actions. Use cases: duplicate SaaS detection, license right-sizing, shadow IT triage.",
  "pdf chaos to erp": "Every manufacturing company has that person copying data from PDFs into the ERP. At one Swiss CNC shop, that was the CEO—20 hours a week. An AI-powered extraction engine with 90% automation rates, payback within months, and iterative learning. Honest field report on where LLMs excel and where they quietly hallucinate in manufacturing.",
  "agentic customer engagement": "Customer engagement in pharma is moving toward an agentic future where systems actively guide what to do next. A Customer 360 copilot that continuously analyzes behavior, preferences, and interactions. Rather than starting with chat, users see clear priorities and recommended actions upfront.",
  "risk free genai smes": "Generative AI promises enormous productivity gains—yet for SMEs, barriers remain. A pay-per-use approach that makes innovation predictable, scalable, and risk-free. Three real-world examples in manufacturing, finance, and Voice AI receptionist. We take care of the implementation free of charge, free of risk.",
  "testing llm outputs": "Building LLM-based apps is all fun and games until they start growing. Every little change can cause a butterfly effect. Our journey from a small app to a complex, skills-based system where we eventually turned to Promptfoo. A system that catches regressions and evaluates solution quality and maintainability.",
  "ai at the edge": "Recent advances are enabling AI applications running directly on devices like robots, cameras, and industrial systems. The talk explores when edge AI becomes necessary, including lightweight language models and specialized hardware. Focus on performing vector search and semantic memory locally on edge devices.",
  "full stack sovereignty": "Europe is making unprecedented investments in AI sovereignty—but most strategies stop at infrastructure. True sovereignty is a stack: from data center through model training to application orchestration. A gap at any layer means someone else holds the keys. Real-world architecture patterns for regulated enterprises.",
  "why specialized models": "Every frontier model follows the same lifecycle: dazzle in demos, get adopted for PoCs, then teams realize they need something smaller and purpose-built. The economics of the frontier-to-specialist pipeline: when to fine-tune, when distillation works, and why production AI is heading toward diverse model ecosystems.",
  "edge ai revolution": "As AI adoption accelerates, many solutions still depend on cloud-based processing—introducing latency, bandwidth constraints, and data privacy challenges. Edge AI brings intelligence directly to embedded systems. Concrete examples from instant quality control on production lines to autonomous operation in remote environments.",
  "data sovereignty foundation": "Enterprise GenAI can only deliver sustainable value built on data sovereignty, security, and control. Adoption doesn't fail because of missing technology, but due to fragmented data, regulatory constraints, and lack of trust. Data sovereignty is the essential enabler for scalable, responsible, enterprise-ready GenAI.",
  "decentralized ai": "AI agents are becoming integral to enterprise workflows, but today's systems operate in silos—they can't verify each other's identity or negotiate payments. Masumi provides decentralized infrastructure: on-chain identity, trustless agent-to-agent payments via escrow smart contracts, and a public registry for discovery and reputation scoring.",
  "from data to wisdom": "The future of decision-making will be won by organizations that pair human judgment with AI at scale. We unpack how data becomes wisdom through four layers, giving participants a practical mental model for designing robust Human-AI decision systems that are reliable, auditable, and safe for the boardroom.",
  "how ai agents negotiate": "How do AI agents resolve conflicts when there is no 'right' answer? Insights from nearly 500 automated negotiation experiments with Claude, GPT, and Gemini. Over 85% reached agreement—in virtually all successful cases by adopting structured governance mechanisms. Governance design shapes behavior more than model intelligence alone.",
  "service offerings cscs": "Innovative start-ups and SMEs use a lot of computing resources, often at very high prices from foreign cloud providers. The Swiss National Supercomputing Center offers compelling alternatives, serving not only the academic ecosystem but also its extended mandate of serving broader society.",
  "cognitive debt and ai": "GenAI is delivering measurable gains: ChatGPT cut task time by about 40% while improving quality by 18%. But not everyone. And speed is not the whole story. Recent studies suggest GenAI can also weaken quality control, creating cognitive debt that accumulates invisibly until a crisis exposes it.",
  "can you see the algorithm": "AI increasingly shapes everyday life, yet its infrastructures often remain invisible. Drawing on the exhibition 'Can You See Me Now?' by WE ARE AIA, artistic practices reveal systems of data tracking, algorithmic governance, and digital surveillance, making complex technologies tangible through experiential learning.",
  "ai-native vc": "VCs evaluate AI startups. But what if the VC itself runs on AI? At Ellipsis Venture, we've built agentic systems for deal flow, diligence, and fund ops—turning a two-partner fund into something that operates like a much larger team. Part demo, part manifesto.",
  "pre-seed in ch": "For founders, this lecture offers a concrete, honest picture of pre-seed fundraising in Switzerland—less about decks and metrics, more about people and perception. Understanding what investors are actually betting on at this stage.",
  "dancing plague": "2girls1comp is a modding duo whose work changes the logic of video games as an act of creative counter-play, revealing the social and economic fabric in which they are immersed: from reclaiming global digital infrastructures to commenting on free labor within capitalist ideologies of the gaming industry.",
  "friendly fire shrink": "An AI psychiatrist for neurophysiological impact research. Manuel Flurin Hendry investigates the pressures of digital systems on self-perception, visual education, labor relations and artistic practice. His book 'The Feeling Machine' will be published by De Gruyter in 2026.",
  "why technology needs art": "Generative AI is transforming every sector, but most conversations occur in isolation. The 'After the Algorithm' festival breaks that pattern by bringing artists and scientists into direct contact with general audiences. When technology moves this fast, we need more critical and creative thinking, ethical questioning—all playful, experiential and speculative.",
  "harnessing silicon personas": "Engineering creates robust simulation systems combining real-world data with behavioral instructions to replicate individual decision-making patterns. Leverages synthetic outputs to simplify traditional research, reduce biases, and minimize AI hallucinations. Integrating high-fidelity outputs into marketing automation to drive measurable Customer Lifetime Value growth.",
  "building ai that works": "Most organizations scaling AI encounter breakdowns despite strong models and successful pilots. This interactive session immerses participants in simulated AI transformation scenarios with real constraints—data limitations, cost pressure, user behavior, governance requirements. Discover why 'working' systems often fail in reality.",
  "designing llm agents": "This engineering-focused workshop explores LLM agent system design: how GenAI applications evolve from single-prompt interactions into structured agent-based architectures. Covers reasoning patterns, tool integration, memory, planning, and orchestration. Hands-on exploration of LangGraph and CrewAI.",
  "zero to production ready agents": "Build a production-ready Customer Support Agent with Amazon Bedrock AgentCore. Seven progressive labs: creating agent prototypes, implementing persistent memory, connecting to real data through AgentCore Gateway, deploying with observability, and building customer-facing applications. Real-world e-commerce scenarios.",
  "governance & ethics": "An invite-only roundtable for policy, legal, and compliance leaders. As regulation evolves—from the EU AI Act to Swiss-specific approaches—organisations must balance innovation with accountability, transparency, and fairness. Discuss practical governance models, risk assessment, and embedding ethical principles without stifling progress.",
  "pharma & healthcare": "An invite-only roundtable for leaders in pharmaceuticals, biotech, and healthcare. The stakes are uniquely high—regulatory approval, patient safety, and data privacy demand rigorous validation. Discuss real-world applications, the path from research to clinical deployment, and navigating the regulatory landscape.",
  "ai builders": "Code is cheap now. Software isn't. Apps are becoming agents. Products designed for agents, not humans. Agents with wallets. Pricing when agent labor replaces the seat. Defensibility when code is commoditized. This is only for founders and coders building real AI products. One hour. No slides. Just insights."
};

(function() {
  "use strict";

  const STORAGE_KEY = "gaz26_attending";
  const isMobile = window.matchMedia("(max-width: 900px)").matches;

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.create(null);
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return Object.create(null);
      }
      const safe = Object.create(null);
      for (const key of Object.keys(parsed)) {
        if (parsed[key] === true) {
          safe[key] = true;
        }
      }
      return safe;
    } catch {
      return Object.create(null);
    }
  }

  function init() {
    const tables = document.querySelectorAll("table");
    tables.forEach((table, ti) => {
      const rows = table.querySelectorAll("tbody tr");
      rows.forEach((row, ri) => {
        const cells = row.querySelectorAll("td");
        cells.forEach((cell, ci) => {
          if (ci === 0) return;
          if (cell.classList.contains("empty")) return;
          if (row.classList.contains("break")) return;
          const text = cell.textContent.trim();
          if (text === "–" || text === "" || text === "↑") return;

          cell.classList.add("selectable");
          cell.dataset.id = "t" + ti + "_r" + ri + "_c" + ci;
          if (isMobile) {
            cell.addEventListener("click", (e) => {
              e.stopPropagation();
              if (cell._tooltipShown) {
                toggle(cell);
                cell._tooltipShown = false;
                hideTooltip();
              } else {
                document.querySelectorAll("td.selectable").forEach((c) => {
                  c._tooltipShown = false;
                });
                cell._tooltipShown = true;
                showTooltip(cell, e);
              }
            });
          } else {
            cell.addEventListener("click", (e) => {
              e.stopPropagation();
              toggle(cell);
            });
            cell.addEventListener("mouseenter", (e) => {
              cell.classList.add("expanded");
              showTooltip(cell, e);
            });
            cell.addEventListener("mousemove", (e) => moveTooltip(e));
            cell.addEventListener("mouseleave", () => {
              cell.classList.remove("expanded");
              hideTooltip();
            });
          }
        });
      });
    });

    const saved = loadSavedState();
    document.querySelectorAll("td.selectable").forEach((cell) => {
      if (Object.prototype.hasOwnProperty.call(saved, cell.dataset.id)) {
        cell.classList.add("attending");
      }
    });
    updateCount();
  }

  function toggle(cell) {
    cell.classList.toggle("attending");
    save();
    updateCount();
  }

  function save() {
    const state = Object.create(null);
    document.querySelectorAll("td.attending").forEach((cell) => {
      if (cell.dataset.id) {
        state[cell.dataset.id] = true;
      }
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }

  function updateCount() {
    const n = document.querySelectorAll("td.attending").length;
    const countEl = document.getElementById("count");
    if (countEl) countEl.textContent = n + " selected";
  }

  function buildScheduleText() {
    const lines = ["GenAI Zürich 2026 – My Schedule", "=".repeat(40), ""];
    const tables = document.querySelectorAll("table");
    const dayLabels = document.querySelectorAll("h2");

    tables.forEach((table, ti) => {
      const headers = Array.from(table.querySelectorAll("th")).map((th) => th.textContent.trim());
      const dayLabel = dayLabels[ti] ? dayLabels[ti].textContent.trim() : "Day " + (ti + 1);
      let dayHasSelections = false;
      const dayLines = [];

      const rows = table.querySelectorAll("tbody tr");
      rows.forEach((row) => {
        const cells = row.querySelectorAll("td");
        const attending = row.querySelectorAll("td.attending");
        if (attending.length === 0) return;

        const time = cells[0] ? cells[0].textContent.trim() : "";
        attending.forEach((cell) => {
          const ci = Array.from(cells).indexOf(cell);
          const stage = headers[ci] || "";
          const content = cell.textContent.trim();
          dayHasSelections = true;
          dayLines.push(time + " | " + stage);
          content
            .split("\n")
            .filter((l) => l.trim())
            .forEach((l) => {
              dayLines.push("  " + l.trim());
            });
          dayLines.push("");
        });
      });

      if (dayHasSelections) {
        lines.push(dayLabel);
        lines.push("-".repeat(dayLabel.length));
        lines.push(...dayLines);
      }
    });

    if (lines.length <= 3) {
      return "No sessions selected yet.";
    }
    return lines.join("\n");
  }

  function exportText() {
    const text = buildScheduleText();
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gaz26_my_schedule.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  function buildColMap(table) {
    const rows = table.querySelectorAll("tbody tr");
    const map = new Map();
    const spanTracker = [];

    rows.forEach((row) => {
      const cellMap = new Map();
      const tds = row.querySelectorAll("td");
      let logicalCol = 0;
      let tdIdx = 0;

      while (tdIdx < tds.length || logicalCol < 8) {
        while (spanTracker[logicalCol] && spanTracker[logicalCol] > 0) {
          spanTracker[logicalCol]--;
          logicalCol++;
        }
        if (tdIdx >= tds.length) break;

        const td = tds[tdIdx];
        cellMap.set(td, logicalCol);

        const rs = parseInt(td.getAttribute("rowspan"), 10) || 1;
        const cs = parseInt(td.getAttribute("colspan"), 10) || 1;
        for (let c = 0; c < cs; c++) {
          if (rs > 1) spanTracker[logicalCol + c] = rs - 1;
        }
        logicalCol += cs;
        tdIdx++;
      }
      map.set(row, cellMap);
    });
    return map;
  }

  function getAttendingEvents() {
    const events = [];
    const tables = document.querySelectorAll("table");
    const dayDates = ["20260401", "20260402"];

    tables.forEach((table, ti) => {
      const headers = Array.from(table.querySelectorAll("th")).map((th) => th.textContent.trim());
      const date = dayDates[ti] || dayDates[0];
      const colMap = buildColMap(table);
      const rows = table.querySelectorAll("tbody tr");

      rows.forEach((row) => {
        const cellMap = colMap.get(row);
        if (!cellMap) return;
        const cells = row.querySelectorAll("td");
        const attending = row.querySelectorAll("td.attending");
        if (attending.length === 0) return;

        let timeText = "";
        cells.forEach((c) => {
          if (cellMap.get(c) === 0) timeText = c.textContent.trim();
        });
        const timeMatch = timeText.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);
        if (!timeMatch) return;

        const startH = timeMatch[1].padStart(2, "0");
        const startM = timeMatch[2];
        const endH = timeMatch[3].padStart(2, "0");
        const endM = timeMatch[4];
        const toUTC = (d, h, m) => {
          let uh = parseInt(h, 10) - 2;
          const ud = d;
          if (uh < 0) {
            uh += 24;
          }
          return ud + "T" + String(uh).padStart(2, "0") + m + "00Z";
        };
        const dtStart = toUTC(date, startH, startM);
        const dtEnd = toUTC(date, endH, endM);

        attending.forEach((cell) => {
          const logCol = cellMap.get(cell);
          const stage = logCol != null && headers[logCol] ? headers[logCol] : "";
          const strong = cell.querySelector("strong");
          const title = strong ? strong.textContent.trim() : cell.textContent.trim().substring(0, 60);

          let evEnd = dtEnd;
          const cellTimeMatch = cell.textContent.match(/\((\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);
          if (cellTimeMatch) {
            evEnd = toUTC(date, cellTimeMatch[3].padStart(2, "0"), cellTimeMatch[4]);
          }

          const localStart = date + "T" + startH + startM + "00";
          let localEnd = date + "T" + endH + endM + "00";
          if (cellTimeMatch) {
            localEnd = date + "T" + cellTimeMatch[3].padStart(2, "0") + cellTimeMatch[4] + "00";
          }

          const desc = findDescription(cell.textContent) || "";
          const roomTag = cell.querySelector(".room-tag");
          const room = roomTag ? roomTag.textContent : "";
          events.push({ title, stage, room, desc, dtStart, dtEnd: evEnd, localStart, localEnd, date });
        });
      });
    });
    return events;
  }

  function sanitizeIcsText(value) {
    return String(value).replace(/[\r\n\\;,]+/g, " ").trim();
  }

  function exportICS() {
    const events = getAttendingEvents();
    if (events.length === 0) {
      alert("No sessions selected yet.");
      return;
    }

    let ics =
      "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//GenAI Zurich 2026//Schedule//EN\r\nCALSCALE:GREGORIAN\r\nMETHOD:PUBLISH\r\nX-WR-CALNAME:GenAI Zurich 2026\r\nX-WR-TIMEZONE:Europe/Zurich\r\n";

    events.forEach((ev, i) => {
      const cleanTitle = sanitizeIcsText(ev.title);
      const locDetail = ev.room ? ev.room + " (" + ev.stage + ")" : ev.stage;
      const cleanDesc = sanitizeIcsText(ev.desc ? ev.desc + " | " + locDetail : locDetail);
      const cleanLoc = sanitizeIcsText("Volkshaus Zurich - " + locDetail);

      ics += "BEGIN:VEVENT\r\n";
      ics += "UID:gaz26-" + i + "-" + ev.dtStart + "@genaizurich.ch\r\n";
      ics += "DTSTART:" + ev.dtStart + "\r\n";
      ics += "DTEND:" + ev.dtEnd + "\r\n";
      ics += "SUMMARY:" + cleanTitle + "\r\n";
      ics += "DESCRIPTION:" + cleanDesc + "\r\n";
      ics += "LOCATION:" + cleanLoc + "\r\n";
      ics += "END:VEVENT\r\n";
    });

    ics += "END:VCALENDAR\r\n";

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gaz26_my_schedule.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportGCal() {
    const events = getAttendingEvents();
    if (events.length === 0) {
      alert("No sessions selected yet.");
      return;
    }

    if (
      events.length > 5 &&
      !confirm("This will open " + events.length + " browser tabs (one per event). Continue?")
    ) {
      return;
    }

    events.forEach((ev) => {
      const params = new URLSearchParams({
        action: "TEMPLATE",
        text: ev.title,
        dates: ev.localStart + "/" + ev.localEnd,
        ctz: "Europe/Zurich",
        details: ev.desc
          ? ev.desc + "\n\n" + (ev.room ? ev.room + " (" + ev.stage + ")" : ev.stage)
          : ev.room
            ? ev.room + " (" + ev.stage + ")"
            : ev.stage,
        location: "Volkshaus Zurich - " + (ev.room ? ev.room : ev.stage),
      });
      window.open(
        "https://calendar.google.com/calendar/render?" + params.toString(),
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  function exportEmail() {
    const text = buildScheduleText();
    const subject = encodeURIComponent("My GenAI Zürich 2026 Schedule");
    const body = encodeURIComponent(text);
    window.location.href = "mailto:?subject=" + subject + "&body=" + body;
  }

  function clearAll() {
    if (!confirm("Remove all selections?")) return;
    document.querySelectorAll("td.attending").forEach((cell) => {
      cell.classList.remove("attending");
    });
    save();
    updateCount();
    const filterToggle = document.getElementById("filterToggle");
    if (filterToggle) filterToggle.checked = false;
    toggleFilter();
  }

  function toggleFilter() {
    const filterToggle = document.getElementById("filterToggle");
    const on = Boolean(filterToggle && filterToggle.checked);
    document.querySelectorAll("table tbody tr").forEach((row) => {
      if (row.classList.contains("break")) {
        if (on) {
          row.classList.add("filtered-break");
        } else {
          row.classList.remove("filtered-break");
        }
        return;
      }
      const cells = row.querySelectorAll("td");
      const hasAttending = row.querySelector("td.attending");
      if (on) {
        if (!hasAttending) {
          row.style.display = "none";
        } else {
          row.style.display = "";
          cells.forEach((cell) => {
            if (!cell.classList.contains("attending") && !cell.classList.contains("time")) {
              cell.classList.add("dimmed");
            } else {
              cell.classList.remove("dimmed");
            }
          });
        }
      } else {
        row.style.display = "";
        cells.forEach((cell) => cell.classList.remove("dimmed"));
      }
    });
  }

  const tooltip = document.getElementById("tooltip");
  const ttTitle = document.getElementById("ttTitle");
  const ttBody = document.getElementById("ttBody");

  function findDescription(cellText) {
    const text = cellText.toLowerCase();
    let bestMatch = null;
    let bestLen = 0;
    for (const key of Object.keys(SESSION_DESC)) {
      const words = key.split(/\s+/);
      const allMatch = words.every((w) => text.includes(w));
      if (allMatch && key.length > bestLen) {
        bestLen = key.length;
        bestMatch = key;
      }
    }
    return bestMatch ? SESSION_DESC[bestMatch] : null;
  }

  function showTooltip(cell, e) {
    const cellText = cell.textContent;
    const desc = findDescription(cellText);
    if (!desc) {
      tooltip.classList.remove("visible");
      return;
    }
    const strong = cell.querySelector("strong");
    ttTitle.textContent = strong ? strong.textContent : "";
    ttBody.textContent = desc;
    tooltip.classList.add("visible");
    moveTooltip(e);
  }

  function moveTooltip(e) {
    const pad = 15;
    let x = e.clientX + pad;
    let y = e.clientY + pad;
    const tw = tooltip.offsetWidth;
    const th = tooltip.offsetHeight;
    if (x + tw > window.innerWidth - 10) x = e.clientX - tw - pad;
    if (y + th > window.innerHeight - 10) y = e.clientY - th - pad;
    tooltip.style.left = x + "px";
    tooltip.style.top = y + "px";
  }

  function hideTooltip() {
    tooltip.classList.remove("visible");
  }

  function searchSchedule(query) {
    const q = query.toLowerCase().trim();
    document.querySelectorAll("td.search-hit").forEach((c) => c.classList.remove("search-hit"));
    document.querySelectorAll("tr.search-hidden").forEach((r) => r.classList.remove("search-hidden"));

    if (!q) return;

    document.querySelectorAll("table tbody tr").forEach((row) => {
      if (row.classList.contains("break")) return;
      const cells = row.querySelectorAll("td");
      let rowHasHit = false;
      cells.forEach((cell, i) => {
        if (i === 0) return;
        if (cell.textContent.toLowerCase().includes(q)) {
          cell.classList.add("search-hit");
          rowHasHit = true;
        }
      });
      if (!rowHasHit) {
        row.classList.add("search-hidden");
      }
    });
  }

  function toggleDay1() {
    const hideEl = document.getElementById("hideDay1");
    const hide = Boolean(hideEl && hideEl.checked);
    const day1h2 = document.querySelectorAll("h2")[0];
    const day1table = document.querySelectorAll("table")[0];
    if (day1h2) day1h2.style.display = hide ? "none" : "";
    if (day1table) day1table.style.display = hide ? "none" : "";
  }

  function filterStage(col) {
    document.querySelectorAll("table").forEach((table) => {
      const rows = table.querySelectorAll("tbody tr, thead tr");
      rows.forEach((row) => {
        const cells = row.querySelectorAll("th, td");
        cells.forEach((cell, i) => {
          if (i === 0) return;
          cell.classList.remove("mobile-visible");
          if (col === "all" || i === parseInt(col, 10)) {
            cell.classList.add("mobile-visible");
          }
        });
      });
    });
  }

  if (isMobile) {
    document.addEventListener("click", (e) => {
      if (!e.target.closest("td.selectable")) {
        hideTooltip();
      }
    });
  }

  // Bind UI event listeners (CSP-safe: no inline event handlers)
  const searchBox = document.getElementById("searchBox");
  if (searchBox) {
    searchBox.addEventListener("input", (e) => searchSchedule(e.target.value));
  }
  const filterToggleEl = document.getElementById("filterToggle");
  if (filterToggleEl) {
    filterToggleEl.addEventListener("change", toggleFilter);
  }
  const hideDay1El = document.getElementById("hideDay1");
  if (hideDay1El) {
    hideDay1El.addEventListener("change", toggleDay1);
  }
  const stageSelectEl = document.getElementById("stageSelect");
  if (stageSelectEl) {
    stageSelectEl.addEventListener("change", (e) => filterStage(e.target.value));
  }
  const btnExportText = document.getElementById("btnExportText");
  if (btnExportText) btnExportText.addEventListener("click", exportText);
  const btnExportEmail = document.getElementById("btnExportEmail");
  if (btnExportEmail) btnExportEmail.addEventListener("click", exportEmail);
  const btnExportICS = document.getElementById("btnExportICS");
  if (btnExportICS) btnExportICS.addEventListener("click", exportICS);
  const btnExportGCal = document.getElementById("btnExportGCal");
  if (btnExportGCal) btnExportGCal.addEventListener("click", exportGCal);
  const btnClearAll = document.getElementById("btnClearAll");
  if (btnClearAll) btnClearAll.addEventListener("click", clearAll);

  filterStage("all");
  init();
})();

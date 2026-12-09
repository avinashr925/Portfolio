export interface ArchitectureNode {
  label: string;
  type: 'input' | 'process' | 'data' | 'output' | 'service';
}

export interface ProjectDataModel {
  name: string;
  description: string;
  fields: string[];
}

export interface ProjectApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'WS' | 'CLI';
  endpoint: string;
  description: string;
}

export interface VerificationBreakdown {
  verified: string[];
  configDependent?: string[];
  planned?: string[];
}

export interface CaseStudySections {
  problem: string;
  role: string;
  approach: string;
  architectureNodes: ArchitectureNode[];
  implementation: string;
  aiPipeline: string;
  challenges: string;
  tradeoffs: string;
  technologies: string[];
  dataModels?: ProjectDataModel[];
  apiDesign?: ProjectApiEndpoint[];
  securityReliability?: string;
  reproducibleSetup?: string;
  verificationBreakdown: VerificationBreakdown;
  resultStatus: string;
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  featured: boolean;
  title: string;
  subtitle: string;
  outcome: string;
  category: string;
  description: string;
  technologies: string[];
  color: string;
  github: string;
  live: string;
  coverImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  status: 'Production' | 'Active Development' | 'Completed';
  caseStudy: CaseStudySections;
}

export const projectsConfig: Project[] = [
  {
    id: 'staysmart',
    slug: 'staysmart',
    number: '01',
    featured: true,
    title: 'StaySmart',
    subtitle: 'Full-stack vacation rental platform with graceful API fallbacks',
    outcome:
      'Deployed vacation rental marketplace with 5-min checkout locks, Socket.IO chat, and rule-based AI fallbacks.',
    category: 'FULL STACK',
    description:
      'A deployed vacation rental platform with property discovery, host listing management, 5-minute checkout booking locks, real-time Socket.IO messaging, PDFKit receipts, and configurable Gemini search/assistant paths.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Cloudinary',
      'Gemini API',
      'Docker',
    ],
    color: '#10b981',
    github: 'https://github.com/avinashr925/StaySmart',
    live: 'https://stay-smart-bice.vercel.app/',
    status: 'Production',
    caseStudy: {
      problem:
        'A rental marketplace needs listing discovery, concurrent booking integrity, host operations, media handling, and guest–host messaging in one cohesive application that stays functional even when optional third-party keys are absent.',
      role: 'Sole full-stack developer — designed and built the Next.js frontend, Express/TypeScript MVC API, MongoDB schemas, Socket.IO messaging, auth flow, and fallback logic.',
      approach:
        'Paired a Next.js App Router frontend with an Express/TypeScript API backed by MongoDB and Mongoose, Cloudinary for media (with local disk fallback), Socket.IO for live chat, and Leaflet + OpenStreetMap Nominatim for maps.',
      architectureNodes: [
        { label: 'Next.js App Router UI', type: 'input' },
        { label: 'Express REST + Socket.IO', type: 'service' },
        { label: 'JWT Auth (15m / 7d Refresh)', type: 'process' },
        { label: '5-Min Checkout Lock', type: 'process' },
        { label: 'MongoDB + Mongoose', type: 'data' },
        { label: 'Gemini / Local Fallback', type: 'service' },
        { label: 'PDFKit Receipts & Host Tools', type: 'output' },
      ],
      implementation:
        'Implemented listing CRUD, 15-minute access tokens + 7-day refresh tokens with revocation handling, a 5-minute checkout lock to coordinate concurrent booking attempts, wishlists, reviews, host coupons, PDFKit receipts, and Socket.IO messaging. Google/GitHub OAuth and Razorpay checkout exist behind config flags alongside a local UPI reference flow.',
      aiPipeline:
        'When GEMINI_API_KEY is supplied, Gemini 1.5 Flash parses natural-language search into MongoDB filters and assists guest travel queries using matching MongoDB listings as context; when unconfigured, every route falls back deterministically to regex/keyword filtering, template replies, and local seasonal pricing heuristics.',
      challenges:
        'Preventing double-bookings under concurrent checkout attempts and decoupling third-party integrations (Gemini, Cloudinary, OAuth, Razorpay) so missing keys never crash core flows.',
      tradeoffs:
        'Maintained dual-path fallback logic (local uploads, regex filtering, heuristic pricing) alongside external APIs. Trade-off: Slightly more branching in service adapters in exchange for 100% local and degraded-mode availability.',
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Socket.IO',
        'Cloudinary',
        'Gemini API',
        'Tailwind CSS',
        'Docker',
      ],
      dataModels: [
        {
          name: 'Listing',
          description: 'Property metadata, coordinates, amenities, and host ownership.',
          fields: [
            'title (String)',
            'location { lat, lng, address }',
            'pricePerNight (Number)',
            'hostId (Ref: User)',
            'images (Array)',
          ],
        },
        {
          name: 'Booking',
          description: 'Reservation lifecycle with overlap checks and 5-minute checkout lock.',
          fields: [
            'listingId (Ref: Listing)',
            'guestId (Ref: User)',
            'startDate (Date)',
            'endDate (Date)',
            'lockExpiresAt (Date)',
            'status (Pending|Confirmed|Cancelled)',
          ],
        },
        {
          name: 'Message',
          description: 'Persisted Socket.IO room messages between guest and host.',
          fields: [
            'conversationId (String)',
            'sender (Ref: User)',
            'recipient (Ref: User)',
            'content (String)',
            'createdAt (Timestamp)',
          ],
        },
      ],
      apiDesign: [
        {
          method: 'POST',
          endpoint: '/api/bookings',
          description: 'Validates date boundaries and acquires a 5-minute checkout lock',
        },
        {
          method: 'GET',
          endpoint: '/api/listings/search',
          description: 'Structured MongoDB listing search via Gemini query parse or regex fallback',
        },
        {
          method: 'WS',
          endpoint: 'socket.io /chat',
          description: 'Room-scoped real-time guest–host messaging',
        },
        {
          method: 'POST',
          endpoint: '/api/assistant/chat',
          description: 'Listing-grounded assistant with Gemini or local template fallback',
        },
      ],
      securityReliability:
        'Short-lived 15-minute JWT access tokens paired with revocable 7-day refresh tokens; MongoDB overlap validation and 5-minute checkout lock guard against concurrent double-booking.',
      reproducibleSetup:
        'Live on Vercel. Locally: clone repo -> configure MONGO_URI, JWT_SECRET (optional GEMINI_API_KEY, CLOUDINARY_*) -> docker compose up / npm run dev in client & server.',
      verificationBreakdown: {
        verified: [
          'Live deployment on Vercel at stay-smart-bice.vercel.app',
          'JWT 15m/7d refresh + revocation, 5-minute checkout lock, and date-overlap validation',
          'Real-time Socket.IO chat, Leaflet maps, and PDFKit booking receipts',
          'Deterministic rule-based fallbacks when external API keys are absent',
        ],
        configDependent: [
          'Gemini 1.5 Flash query parsing and travel assistant (requires GEMINI_API_KEY)',
          'Cloudinary media storage (falls back to local disk uploads)',
          'Google/GitHub OAuth and Razorpay checkout (require provider keys)',
        ],
        planned: ['Real browser screenshot capture in portfolio case study'],
      },
      resultStatus:
        'Live at https://stay-smart-bice.vercel.app/ with public source on GitHub.',
    },
  },
  {
    id: 'ai-career-copilot',
    slug: 'ai-career-copilot',
    number: '02',
    featured: true,
    title: 'AI Career Copilot',
    subtitle: 'Career intelligence platform with TF-IDF + cosine role matching',
    outcome:
      'Node/Express + MongoDB/Redis platform with TF-IDF role matching, ATS scoring, and 41 passing Jest tests across 13 suites.',
    category: 'APPLIED AI & BACKEND',
    description:
      'A resume analysis, ATS scoring, and skill-gap platform built with Node.js, Express, TypeScript, MongoDB, and Redis. Role matching and retrieval run in-process via TF-IDF vectorization and cosine similarity rather than external embedding APIs.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'TF-IDF',
      'Jest',
      'Docker',
    ],
    color: '#10b981',
    github: 'https://github.com/avinashr925/AI-Career-Copilot',
    live: '',
    status: 'Active Development',
    caseStudy: {
      problem:
        'Generic career tools rarely score a candidate’s actual resume and skill inventory against specific target company profiles or answer follow-up questions grounded in stored candidate context.',
      role: 'Solo developer — built the Next.js frontend, Express/TypeScript REST API, TF-IDF + cosine similarity matcher, MongoDB/Redis persistence, and 13-suite Jest test harness.',
      approach:
        'Separated a Next.js client from an Express/TypeScript API backed by MongoDB and Redis. Implemented resume parsing, ATS scoring, 5 target company skill-gap benchmarks, and in-process TF-IDF + cosine similarity retrieval without external vector database infrastructure.',
      architectureNodes: [
        { label: 'Resume / Role Input', type: 'input' },
        { label: 'Next.js UI', type: 'process' },
        { label: 'Express REST API (Zod + JWT)', type: 'service' },
        { label: 'ATS & Skill-Gap Scorer', type: 'process' },
        { label: 'TF-IDF + Cosine Retrieval', type: 'process' },
        { label: 'MongoDB & Redis', type: 'data' },
        { label: 'Role Fit & Interview Modules', type: 'output' },
      ],
      implementation:
        'Includes Express modules for JWT auth, Zod validation, resume parsing, ATS/skill-gap scoring across 5 target company profiles, GitHub profile fetching, interview sessions, and TF-IDF retrieval. Verified with 41 passing Jest tests across 13 suites.',
      aiPipeline:
        'Documents and candidate sections are tokenized and weighted in-process using TF-IDF vectors and ranked via cosine similarity. It does not use neural embeddings, LangChain, FAISS, or a hosted vector DB. External LLM interview completions are configuration-dependent if an API key is supplied; scoring and TF-IDF retrieval run locally without one.',
      challenges:
        'Keeping documentation aligned with the real implementation (in-process TF-IDF + cosine rather than hosted neural embeddings) and keeping resume parsing modular and deterministic under unit tests.',
      tradeoffs:
        'Chose in-process TF-IDF + cosine similarity over a separate Python/FAISS or managed vector database. Trade-off: Zero external vector-DB latency, cost, or ops overhead and deterministic Jest testability, at the cost of lexical rather than dense semantic synonym matching.',
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Redis',
        'TF-IDF',
        'Zod',
        'JWT',
        'Jest',
        'Docker',
      ],
      dataModels: [
        {
          name: 'CandidateProfile',
          description: 'Stores parsed resume text, extracted skills, experience, and ATS score.',
          fields: [
            'userId (ObjectId)',
            'rawResumeText (String)',
            'extractedSkills (Array)',
            'experienceMonths (Number)',
            'atsScore (Number)',
          ],
        },
        {
          name: 'InterviewSession',
          description: 'Tracks interview simulation prompts, candidate responses, and rubric notes.',
          fields: ['sessionId (UUID)', 'roleId (String)', 'qnaHistory (Array)', 'feedbackNotes (String)'],
        },
      ],
      apiDesign: [
        {
          method: 'POST',
          endpoint: '/api/resume/parse',
          description: 'Parses uploaded resume text into structured skills and ATS metrics',
        },
        {
          method: 'POST',
          endpoint: '/api/match/role-fit',
          description: 'Computes TF-IDF cosine similarity against 5 target engineering benchmarks',
        },
        {
          method: 'POST',
          endpoint: '/api/copilot/query',
          description: 'Retrieves top-scoring candidate context chunks via TF-IDF',
        },
      ],
      securityReliability:
        'Zod schema validation on request bodies, rate-limited upload endpoints, stateless JWT middleware, and 41 automated Jest tests across 13 suites.',
      reproducibleSetup:
        'Clone repo -> docker compose up (MongoDB/Redis) -> npm install in client & server -> configure .env (PORT, MONGO_URI, JWT_SECRET) -> npm test / npm run dev.',
      verificationBreakdown: {
        verified: [
          'TypeScript Express modules for auth, resume parsing, ATS scoring, and 5 company benchmarks',
          'In-process TF-IDF vectorization and cosine similarity ranking',
          '41 passing Jest tests across 13 suites',
        ],
        configDependent: [
          'Optional external LLM completions (requires API key)',
          'GitHub profile live fetching (subject to GitHub API rate limits)',
        ],
        planned: ['Public production deployment URL', 'Application screenshots'],
      },
      resultStatus:
        'Public GitHub repository with backend Jest suite passing; not yet hosted at a public production URL.',
    },
  },
  {
    id: 'simplex-assembler-emulator',
    slug: 'simplex-assembler-emulator',
    number: '03',
    featured: true,
    title: 'Simplex Assembler & Emulator',
    subtitle: 'Two-pass C assembler and 65,536-word virtual CPU emulator',
    outcome:
      'Two-pass assembler and SIMPLEX CPU emulator in C with 65,536-word memory, validation, and 5 assembly test programs.',
    category: 'SYSTEMS & ARCHITECTURE',
    description:
      'A systems programming project implementing a two-pass assembler and SIMPLEX instruction-set emulator in C, complete with symbol-table resolution, branch-offset encoding, diagnostic validation, and step-level execution tracing.',
    technologies: ['C', 'Assembly Language', 'Computer Architecture', 'CLI'],
    color: '#10b981',
    github: '',
    live: '',
    status: 'Completed',
    caseStudy: {
      problem:
        'Understanding how assembly source becomes executable machine words requires both resolving forward label references cleanly and executing the resulting binary accurately against hardware registers and memory.',
      role: 'Sole author — implemented the two-pass C assembler, instruction decoder/emulator, validation checks, execution tracer, and 5 test assembly programs.',
      approach:
        'Structured the toolchain into two clean phases: Pass 1 constructs the symbol table and catches duplicate labels; Pass 2 resolves addresses, computes PC-relative branch offsets, emits 32-bit machine words, and feeds the 65,536-word SIMPLEX emulator.',
      architectureNodes: [
        { label: 'Assembly Source (.asm)', type: 'input' },
        { label: 'Pass 1: Symbol Table', type: 'process' },
        { label: 'Pass 2: Branch Offsets & Encoding', type: 'process' },
        { label: 'Validation & Diagnostics', type: 'process' },
        { label: '65,536-Word Memory + Registers', type: 'data' },
        { label: 'Trace Log & Machine Output', type: 'output' },
      ],
      implementation:
        'Implemented instruction decoding and execution for arithmetic, branching, memory load/store, stack, and procedure-call instructions across A, B, PC, and SP registers, plus validation for undefined/duplicate labels, invalid operands, and malformed instructions.',
      aiPipeline: 'No ML pipeline — deterministic systems software in C.',
      challenges:
        'Handling forward label references in branch/jump instructions without extra passes and ensuring signed offset arithmetic matches the emulator fetch-decode-execute cycle.',
      tradeoffs:
        'Chose a strict two-pass design with a fixed 65,536-word memory model over single-pass backpatching. Trade-off: Simpler, easier-to-audit symbol resolution and clear Pass 1 error reporting before emission, assuming source programs fit in memory.',
      technologies: ['C', 'Assembly Language', 'Computer Architecture'],
      dataModels: [
        {
          name: 'CpuState',
          description: 'SIMPLEX machine state tracked across each fetch-decode-execute step.',
          fields: ['A (int32)', 'B (int32)', 'PC (uint32)', 'SP (uint32)', 'memory[65536] (int32)'],
        },
        {
          name: 'SymbolEntry',
          description: 'Label-to-address mapping populated during Pass 1.',
          fields: ['label (char[])', 'address (int)', 'isDefined (bool)'],
        },
      ],
      apiDesign: [
        {
          method: 'CLI',
          endpoint: './asm program.asm',
          description: 'Runs two-pass assembly, emits listing + object machine code, and reports diagnostics',
        },
        {
          method: 'CLI',
          endpoint: './emu program.o -trace',
          description: 'Executes machine words with register/memory tracing across 65,536 words',
        },
      ],
      securityReliability:
        'Explicit bounds and syntax validation for undefined/duplicate labels, invalid operands, and malformed instructions; verified functionally across 5 assembly source programs.',
      reproducibleSetup:
        'Compile with gcc/clang -> run assembler on included .asm fixtures -> execute generated object files with trace flag.',
      verificationBreakdown: {
        verified: [
          'Two-pass C assembler with symbol table, label resolution, and branch-offset encoding',
          'SIMPLEX emulator with 65,536-word memory and A, B, PC, SP registers',
          'Validation for undefined/duplicate labels, invalid operands, and malformed instructions',
          '5 assembly source test programs and execution trace logging',
        ],
        planned: ['Public GitHub repository link once published'],
      },
      resultStatus:
        'Completed academic/systems project on resume; public GitHub URL pending confirmation.',
    },
  },
  {
    id: 'moviemind',
    slug: 'moviemind',
    number: '04',
    featured: false,
    title: 'MovieMind',
    subtitle: 'Movie recommendation and TF-IDF metadata discovery project',
    outcome:
      'Hybrid Python recommender blending Scikit-learn TF-IDF plot similarity with collaborative rating signals.',
    category: 'ML SYSTEM',
    description:
      'A personal recommendation project combining collaborative rating signals with Scikit-learn TF-IDF cosine similarity over movie metadata. Public source and live deployment are not published yet.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    color: '#10b981',
    github: '',
    live: '',
    status: 'Completed',
    caseStudy: {
      problem:
        'Rating-only recommenders struggle with cold-start titles or natural-language plot queries where collaborative history is sparse.',
      role: 'Sole developer — built the Python preprocessing pipeline, TF-IDF sparse similarity matrix, and hybrid ranker.',
      approach:
        'Prototype a hybrid ranker blending metadata/plot TF-IDF cosine neighbors with collaborative rating signals on public movie datasets.',
      architectureNodes: [
        { label: 'Search Query / Title', type: 'input' },
        { label: 'Pandas / NumPy Cleaning', type: 'process' },
        { label: 'TF-IDF + Rating Features', type: 'process' },
        { label: 'Weighted Cosine Ranker', type: 'process' },
        { label: 'Top-K Recommended Titles', type: 'output' },
      ],
      implementation:
        'Preprocesses tabular movie metadata and plot text with Pandas and NumPy, vectorizes text with Scikit-learn TF-IDF, and scores cosine neighbors in memory.',
      aiPipeline:
        'Sparse TF-IDF text vectorization + cosine neighbor scoring blended with collaborative scores. No neural embedding API or GPU inference is claimed.',
      challenges:
        'Balancing cold-start metadata matching against rating popularity while keeping the similarity matrix compact in memory.',
      tradeoffs:
        'Used sparse TF-IDF matrices + collaborative weighting instead of a deep neural ranker. Trade-off: Fast CPU execution and interpretable scores with zero GPU requirement.',
      technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
      dataModels: [
        {
          name: 'MovieFeatureVector',
          description: 'Sparse TF-IDF plot vector paired with genre tags and average rating.',
          fields: ['movieId (Int)', 'title (String)', 'genres (Array)', 'tfidfVector (Sparse)', 'avgRating (Float)'],
        },
      ],
      apiDesign: [
        {
          method: 'GET',
          endpoint: '/recommend?title={name}&k=5',
          description: 'Returns top-K titles ranked by weighted hybrid cosine score',
        },
      ],
      securityReliability:
        'Precomputed sparse matrices avoid per-request matrix factorization spikes.',
      verificationBreakdown: {
        verified: [
          'Python preprocessing pipeline using Pandas and NumPy',
          'TF-IDF vectorization and cosine similarity scoring with Scikit-learn',
        ],
        planned: ['Public GitHub repository release and web API wrapper'],
      },
      resultStatus: 'Personal project; GitHub and live demo URLs are not published.',
    },
  },
  {
    id: 'tradeflow',
    slug: 'tradeflow',
    number: '05',
    featured: false,
    title: 'TradeFlow',
    subtitle: 'Paper trading and simulated orderbook ledger',
    outcome:
      'Paper-trading simulator enforcing cash sufficiency invariants across virtual orders and P&L tracking.',
    category: 'SYSTEMS',
    description:
      'A personal paper-trading project exploring quote updates, simulated order fills, and portfolio ledger accounting. Public source and live deployment are not published yet.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js'],
    color: '#10b981',
    github: '',
    live: '',
    status: 'Completed',
    caseStudy: {
      problem:
        'Practicing order mechanics without real capital requires a deterministic simulated order book and consistent virtual balance accounting.',
      role: 'Sole developer — designed the React/TypeScript portfolio UI and Node/Express order simulation logic.',
      approach:
        'Built a simulated quote/order backend paired with a TypeScript client ledger enforcing cash invariants before filling BUY orders.',
      architectureNodes: [
        { label: 'Trading Dashboard', type: 'input' },
        { label: 'Quote / Order API', type: 'service' },
        { label: 'Simulated Execution', type: 'process' },
        { label: 'Portfolio Ledger', type: 'data' },
        { label: 'Unrealized P&L View', type: 'output' },
      ],
      implementation:
        'Scoped around paper order placement, simulated fills, and weighted average entry cost P&L calculations.',
      aiPipeline: 'No ML pipeline is claimed for this project.',
      challenges:
        'Preventing double-crediting or negative virtual balances when orders update against changing quotes.',
      tradeoffs:
        'Decoupled simulation from live broker APIs. Trade-off: Deterministic local testing without broker rate limits while deferring live exchange integration.',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js'],
      dataModels: [
        {
          name: 'Order',
          description: 'Simulated buy/sell order record.',
          fields: ['orderId (UUID)', 'symbol (String)', 'side (BUY|SELL)', 'quantity (Number)', 'price (Number)', 'status'],
        },
        {
          name: 'PortfolioPosition',
          description: 'Tracks average cost and unrealized P&L per symbol.',
          fields: ['symbol (String)', 'shares (Number)', 'avgCost (Number)', 'unrealizedPnL (Number)'],
        },
      ],
      apiDesign: [
        { method: 'POST', endpoint: '/api/orders', description: 'Places virtual market or limit order' },
        { method: 'GET', endpoint: '/api/portfolio', description: 'Returns cash balance, positions, and P&L' },
      ],
      securityReliability:
        'Enforces cash sufficiency checks before BUY execution to prevent negative virtual balances.',
      verificationBreakdown: {
        verified: [
          'Paper-trading ledger math and average-cost P&L calculations',
          'React/TypeScript portfolio dashboard state flow',
        ],
        planned: ['Public GitHub repository release', 'Live sandbox quote feed integration'],
      },
      resultStatus: 'Personal project; GitHub and live demo URLs are not published.',
    },
  },
];

export const featuredProjects = projectsConfig.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsConfig.find((p) => p.slug === slug);
}

export type ProjectId = (typeof projectsConfig)[number]['id'];

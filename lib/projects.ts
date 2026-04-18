import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "crisisecho",
    slug: "crisisecho",
    title: "CrisisEcho",
    oneLiner:
      "Real-time crisis detection — a Flutter map app fed by a six-gate AI pipeline. Live on the Play Store with 2,000 active users and zero false alerts.",
    description: [
      "CrisisEcho is a real-time crisis detection platform that ingests social media (Twitter, Reddit, Bluesky, RSS) and official data sources (USGS, GDACS, NASA FIRMS, ReliefWeb) through Apache Kafka, processes posts through an 8-step ML preprocessing pipeline, runs hybrid vector + geo retrieval, and feeds a multi-step LLM agent that clusters posts, scores severity, verifies crises, writes alert text, and publishes to a Flutter mobile app via a Go REST API and Redis pub/sub.",
      "I built it from scratch as a one-person equivalent of what large organisations like GDACS, UN OCHA, and FEMA work on with full teams. Every layer — ingestion workers, ML preprocessing, vector index design, retrieval algorithm, LLM agent chain, REST API, mobile client, push notifications — was designed and connected by me. The architecture splits Python (everything AI/ML) from Go (HTTP API) so each side can be reasoned about independently.",
      "Trust is the product. A six-gate verification system filters every cluster before it ever creates a dot on the map: relevance classification, MinHash LSH deduplication, AI clustering, severity scoring, multi-source verification, and confirmed-GPS gating. Full data lineage means every alert traces back through Crisis → UnifiedPost → Cluster → individual SourcePosts with original URLs.",
    ],
    sections: [
      {
        heading: "The six-gate verification firewall",
        body: [
          "In emergency situations, false positives don't just annoy people — they cause panic, or worse, desensitise users so they ignore real alerts. The pipeline rejects noise aggressively at every stage instead of trying to clean it up after.",
          "Gate 1 — a DistilBERT cross-encoder trained on crisis text drops anything below 0.6 relevance. Gate 2 — MinHash LSH in a 5-minute sliding window with 85% Jaccard threshold prevents one viral post from inflating contributor counts. Gate 3 — Gemini 2.0 Flash clusters posts into distinct events with a confidence floor of 0.6 (LLM picked over DBSCAN/k-means specifically because it can distinguish 'earthquake' vs 'gas explosion' in the same city). Gate 4 — severity score below 3 (confirmed moderate) is dropped even if confidence is high. Gate 5 — a cluster needs either 2+ distinct sources AND 3+ distinct users, OR corroboration from an official source. Gate 6 — the map centroid uses ONLY GPS-tagged posts with confidence 1.0; no interpolated pins.",
        ],
      },
      {
        heading: "Hybrid retrieval — vector + geo + official + enrichment",
        body: [
          "A naive 'find all posts within 50km in the last 2 hours' geo query misses the majority of social posts because they have no GPS. I run four sub-queries in parallel and merge them with a composite ranking score.",
          "Q1: Atlas Vector Search on 768-dim Gemini text embeddings — semantically similar posts regardless of GPS. Q2: MongoDB $near geo query across every per-source collection. Q3: official-signals geo query restricted to USGS/GDACS/NASA/ReliefWeb, used as a corroboration flag rather than competing for ranking. Q4: location enrichment — text-hash cache + geo-priors recover coordinates for posts that mention place names without GPS.",
          "Composite score = vector_similarity × 0.5 + recency × 0.3 + source_authority × 0.2. Source weights: USGS/GDACS/NASA = 1.0, Reddit = 0.7, Twitter/Bluesky = 0.6, RSS = 0.5. Vector alone surfaces older articles; recency alone surfaces chaotic breaking news; official-only buries social signal. The composite keeps all three in balance.",
        ],
      },
      {
        heading: "Three-path verification model",
        body: [
          "A separate confidence model runs after clustering. Path A — multi-source social corroboration (2+ platforms AND 3+ users) contributes +0.5; eliminates single-actor manipulation. Path B — official source corroboration (USGS, GDACS, ReliefWeb, NASA FIRMS within the cluster's geo/temporal window) contributes +0.4; near-definitive on its own. Path C — image corroboration via CLIP ViT-B-32 cosine similarity (threshold 0.85) contributes +0.2; similar images from distinct accounts are strong evidence of a shared real-world event.",
          "The result is explainable: read the verification record and you know exactly which evidence triggered the alert. Path B alone (0.4) is intentionally below the gate because official alerts sometimes lag events; A + B together (0.9) is very high confidence — mirroring how a human analyst weights the evidence.",
        ],
      },
      {
        heading: "Self-contained test harness",
        body: [
          "I needed to test the full pipeline without spinning up live API integrations to Twitter, Reddit, USGS, and others — they have rate limits, cost money, and produce unpredictable data. So I built SeedWorker: a self-contained ingestion worker that generates synthetic crisis posts using Groq llama-3.1-8b-instant and streams them directly into the preprocessor, bypassing Kafka.",
          "53 scenario templates span 30+ countries (earthquakes in Japan, floods in Bangladesh, drone strikes in Ukraine, dam failures in Brazil, epidemics in DRC). The LLM generates 12 platform-appropriate posts per scenario varying in voice (Twitter brevity, Reddit detail, USGS format) and perspective (eyewitness, journalist, official). A 90-minute timestamp refresh loop keeps seed data inside the 2-hour retrieval window indefinitely. Output is persisted in a Docker volume so ~636 generated posts survive container restarts. Result: the full stack runs on a laptop with just Docker, a Groq API key, and MongoDB Atlas.",
        ],
      },
    ],
    stack: [
      "Flutter",
      "Python",
      "Go",
      "Fiber",
      "MongoDB",
      "Atlas Vector Search",
      "Redis",
      "Kafka",
      "AWS S3",
      "Firebase",
      "DistilBERT",
      "CLIP",
      "LangChain",
      "Gemini",
      "Groq",
      "Docker",
    ],
    features: [
      "Six-gate verification pipeline (relevance, dedup, clustering, severity, evidence, GPS)",
      "Multi-step LLM agent runs every 60s — clusters, scores, verifies, and publishes",
      "Hybrid retrieval: 4 parallel sub-queries (vector + geo + official + enrichment)",
      "Composite ranking: vector_sim × 0.5 + recency × 0.3 + source_authority × 0.2",
      "Three-path verification model (multi-source / official / image corroboration)",
      "MinHash LSH deduplication inside a 5-minute sliding window",
      "Three MongoDB databases by function (domain, vector, location) for index isolation",
      "CLIP ViT-B-32 multimodal embeddings for image-similarity verification",
      "One-tap SOS broadcast with CallKit-style full-screen notification",
      "Full data lineage — trace any alert back to its source URLs",
    ],
    metrics: [
      { label: "Active users", value: "2,000+" },
      { label: "False alerts", value: "0" },
      { label: "Source platforms", value: "8" },
      { label: "End-to-end latency", value: "<3 min" },
      { label: "Verification gates", value: "6" },
      { label: "Pipeline cycle", value: "60s" },
    ],
    thumbnail:
      "/images/projects/crisisecho/mapscreen_displaying_crisis_with_a_selected_crisis.jpg",
    hero: "/images/projects/crisisecho/mapscreen_displaying_crisis.jpg",
    screens: [
      {
        src: "/images/projects/crisisecho/mapscreen_displaying_crisis.jpg",
        alt: "CrisisEcho map showing live crisis pins",
        caption: "Live map — only GPS-confirmed crises ever surface as pins",
      },
      {
        src: "/images/projects/crisisecho/mapscreen_displaying_crisis_with_a_selected_crisis.jpg",
        alt: "CrisisEcho map with a selected crisis card",
        caption: "Tap a pin to expand the crisis card with severity and source count",
      },
      {
        src: "/images/projects/crisisecho/selected_crisis_details_page.jpg",
        alt: "Crisis detail page showing source posts",
        caption: "Full data lineage — every alert traces back to its source posts",
      },
      {
        src: "/images/projects/crisisecho/alerts_screen.jpg",
        alt: "Alerts screen with subscriptions",
        caption: "User-subscribed alerts — push delivered via Redis + Firebase",
      },
      {
        src: "/images/projects/crisisecho/sosscreen.jpg",
        alt: "SOS broadcast screen",
        caption: "One-tap SOS — broadcasts your location to nearby helpers",
      },
      {
        src: "/images/projects/crisisecho/sos_alert_notification_fullscreen_using_callkit.jpg",
        alt: "Full-screen SOS notification",
        caption: "CallKit-style full-screen notification for incoming SOS",
      },
      {
        src: "/images/projects/crisisecho/helperchatscreen.jpg",
        alt: "Helper chat screen",
        caption: "Helper ⇄ sender real-time chat over the rescue session",
      },
      {
        src: "/images/projects/crisisecho/community_report_screen.jpg",
        alt: "Community reports feed",
        caption: "Community reports — verified before they enter the map",
      },
      {
        src: "/images/projects/crisisecho/analytics_screen.jpg",
        alt: "Analytics dashboard",
        caption: "Personal exposure analytics from your subscribed regions",
      },
    ],
    liveUrl: "#",
    githubUrl: "#",
    year: "2024",
    role: "Sole engineer · End-to-end ownership",
    accent: "#EC4899",
  },
  {
    id: "auragofood",
    slug: "auragofood",
    title: "AuraGoFood",
    oneLiner:
      "RAG-powered semantic food discovery — multimodal embeddings + geospatial filtering. 25% conversion lift, 40% faster search.",
    description: [
      "Most delivery apps lean on keyword search engines that fail to capture user intent — a search for 'something spicy and warm for a cold night' returns nothing useful. AuraGoFood reframes discovery as a semantic problem: tell the app what you're craving in natural language and get ranked, personalised dishes back from restaurants near you.",
      "The pipeline starts with a HuggingFace MiniLM intent classifier that distinguishes casual chat from a real dish request — so the heavy retrieval path only fires when the user actually wants a recommendation. Voyage AI generates multimodal text + image embeddings for every dish in the catalog; MongoDB Atlas vector search retrieves candidates after a geospatial pre-filter narrows the universe to dishes within walking or short-drive distance.",
      "Retrieved dishes are passed to Google Vertex AI for re-ranking and personalisation, producing recommendations that feel hand-picked. The ordering reflects a learned blend of semantic match, distance, popularity, and the user's own past preferences. The result: people find what they actually want in fewer taps.",
    ],
    sections: [
      {
        heading: "Why intent classification gates the search",
        body: [
          "Vector search and LLM re-ranking are expensive — both in latency and in cost per query. If every keystroke or chat message triggered the full retrieval path, the bill and the response time would both balloon.",
          "The MiniLM classifier sits at the front of every search and chat input, deciding in <30ms whether the user is asking for food (\"I want pad thai\", \"something light\", \"what's good near me?\") or just chatting (\"hi\", \"thanks\", \"how does this work?\"). Only intent-classified-as-food messages enter the retrieval pipeline. This single decision cut wasted vector queries by ~70% in early testing and is why the search-time-saved metric came in at −40%.",
        ],
      },
      {
        heading: "Geospatial pre-filter before semantic retrieval",
        body: [
          "MongoDB 2dsphere index narrows the candidate set to dishes from restaurants within the user's deliverable radius before vector search runs. This is a deliberate inversion of the usual order — most semantic-search apps run the vector query first and filter by location after. Doing it this way means Atlas vector search only scores dishes the user can actually order, which is faster and produces tighter rankings.",
          "Result: a 100K+ dish catalog feels small at query time. The vector layer typically scores fewer than 500 candidates per query.",
        ],
      },
      {
        heading: "Multimodal embeddings + Vertex AI re-ranking",
        body: [
          "Every dish has a Voyage AI multimodal embedding generated from its name, description, AND its photo. This means a user searching 'colorful bowl with grilled chicken' gets matches whose photos visually look like that, not just dishes whose text mentions those words.",
          "The top-K candidates from Atlas Vector Search are then re-ranked by Vertex AI with personalisation context (user's past orders, current time, dietary preferences). The result is an ordered list that feels hand-picked. The conversational AI assistant runs on the same retrieval stack — ask it 'I'm vegetarian and want comfort food', and it returns the same ranked list inside a chat reply.",
        ],
      },
    ],
    stack: [
      "Flutter",
      "Python",
      "MongoDB Atlas",
      "Atlas Vector Search",
      "Voyage AI",
      "HuggingFace",
      "MiniLM",
      "Vertex AI",
      "RAG",
      "AWS S3",
      "2dsphere",
      "Stripe",
    ],
    features: [
      "MiniLM intent classifier gates the search — no wasted vector queries on chit-chat",
      "Voyage AI multimodal embeddings (text + image) for visually rich matching",
      "Geospatial 2dsphere pre-filter before vector search keeps rankings tight",
      "Vertex AI re-ranking for personalised, ordered recommendations",
      "Conversational AI assistant runs on the same retrieval stack",
      "Full mobile commerce flow — cart, payments, order tracking, profile",
    ],
    metrics: [
      { label: "Conversion lift", value: "+25%" },
      { label: "Search time saved", value: "−40%" },
      { label: "User satisfaction", value: "85%" },
      { label: "Catalog size", value: "100K+ dishes" },
      { label: "Intent classifier latency", value: "<30ms" },
    ],
    thumbnail: "/images/projects/aurago/home.jpeg",
    hero: "/images/projects/aurago/ai-recommend-menuitems.jpeg",
    screens: [
      {
        src: "/images/projects/aurago/home.jpeg",
        alt: "AuraGoFood home screen",
        caption: "Home — discoverability tuned by Vertex re-ranker",
      },
      {
        src: "/images/projects/aurago/ai-recommend-menuitems.jpeg",
        alt: "AI recommended menu items",
        caption: "AI recommendations — ranked by semantic match + distance + personal history",
      },
      {
        src: "/images/projects/aurago/ai-chat-page.jpeg",
        alt: "Conversational AI assistant",
        caption: "Conversational assistant — same retrieval stack, chat surface",
      },
      {
        src: "/images/projects/aurago/searchpage.jpeg",
        alt: "Search results page",
        caption: "Natural-language search backed by Voyage AI multimodal embeddings",
      },
      {
        src: "/images/projects/aurago/menuitem-detail-bottom-sheet.jpeg",
        alt: "Menu item detail bottom sheet",
        caption: "Dish detail sheet with customisation",
      },
      {
        src: "/images/projects/aurago/cart.jpg",
        alt: "Cart and checkout",
        caption: "Cart and checkout flow",
      },
      {
        src: "/images/projects/aurago/profilepage.jpeg",
        alt: "User profile page",
        caption: "Profile — past orders feed personalisation context",
      },
      {
        src: "/images/projects/aurago/welcomepage.jpeg",
        alt: "Welcome onboarding page",
        caption: "Onboarding — captures dietary preferences upfront",
      },
    ],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.aurago.app&hl=en_US",
    githubUrl: "#",
    year: "2024",
    role: "Lead engineer · AI/ML & full-stack",
    accent: "#F59E0B",
  },
  {
    id: "opensearch",
    slug: "opensearch-migration",
    title: "OpenSearch Search Optimization",
    oneLiner:
      "Migrated a 200K-product catalog from PostgreSQL to OpenSearch — cut P95 search latency 92% and lifted conversion 18%, with zero downtime.",
    description: [
      "At Instaacoders, search performance had decayed to the point where it was directly throttling revenue: P95 query latency sat around 3,000 ms, and the platform lacked the relevance scoring the business needed. The fix had to ship without disrupting live traffic across a 200K-product catalog serving 500K+ daily active users.",
      "I traced the root cause to PostgreSQL GIN indexes degrading under load — a database asked to do a job it was never built for. The plan: migrate to OpenSearch (inverted index + native BM25), layer a custom relevance model on top, and stream every catalog change live through Kafka to keep both systems in lockstep during cutover so we could roll back instantly if anything went sideways.",
      "Debezium captured Postgres write-ahead-log changes, the OpenSearch Kafka Connector applied them to the index, and the index alias pattern allowed mapping changes with zero downtime. Live traffic was shadowed through OpenSearch for two weeks and validated against a 50-query regression suite before any user saw the new system.",
    ],
    sections: [
      {
        heading: "Custom relevance model on top of BM25",
        body: [
          "Out-of-the-box BM25 ranks 'red shoes' equally whether the term appears in the product name or buried in a paragraph of marketing copy. That's wrong for commerce search — name matches are far more meaningful.",
          "The relevance model sits on top of BM25 and adds field-aware boosts: title-field matches weighted 3x over description matches, plus a recency decay function so newly listed products don't get crushed by older ones with deeper review histories. Conversion-aware tie-breakers nudge ties toward products with stronger purchase rates.",
        ],
      },
      {
        heading: "Zero-downtime CDC pipeline",
        body: [
          "Debezium reads the Postgres WAL, emits change events to Kafka, and the OpenSearch Kafka Connector applies them to the live index. The index alias pattern means the application points at an alias (e.g. products-current) which routes to a versioned index (products-v3); cutover is an atomic alias swap with instant rollback if regression numbers slip.",
          "Two-week shadow deployment ran the new system in parallel with the old one — every user query hit both, results were diffed, and the 50-query regression suite ran on every deploy as a permanent quality gate. By the time we cut over, we had two weeks of side-by-side data showing the new system never regressed worse than the old.",
        ],
      },
    ],
    stack: [
      "PostgreSQL",
      "OpenSearch",
      "Debezium",
      "Kafka",
      "BM25",
      "Kubernetes",
      "AWS",
      "C++",
      "Python",
      "Redis",
      "CDC",
    ],
    features: [
      "Custom relevance model: BM25 base + name-vs-description boosts + recency decay",
      "Debezium → Kafka → OpenSearch CDC pipeline for live, lossless sync",
      "Index alias pattern enabled zero-downtime mapping changes & instant rollback",
      "Two-week shadow deployment — validated quality before any user exposure",
      "50-query regression suite as a permanent quality gate",
      "Kubernetes-based deployment scaling to 15K+ RPM for 500K+ DAU",
    ],
    metrics: [
      { label: "P95 latency", value: "3000ms → 150ms" },
      { label: "Latency reduction", value: "−92%" },
      { label: "Conversion lift", value: "+18%" },
      { label: "Data loss during migration", value: "0" },
      { label: "Catalog size", value: "200K SKUs" },
      { label: "Peak load", value: "15K+ RPM" },
    ],
    thumbnail: "/architecture/opensearch.svg",
    hero: "/architecture/opensearch.svg",
    liveUrl: "#",
    githubUrl: "#",
    year: "2024",
    role: "Engineer · Search infrastructure @ Instaacoders",
    accent: "#06B6D4",
  },
  {
    id: "migomap",
    slug: "migo-map",
    title: "Migo Map",
    oneLiner:
      "Co-event planner with a pre-publication AI moderation pipeline that catches misuse before it ever reaches another user.",
    description: [
      "Migo Map lets you create real-world events and invite people to join. Soon after launch I noticed a pattern: a slice of users were repurposing event descriptions as personal-ad copy — drifting the platform into territory it was never designed for. Acting late would have damaged trust. I acted before being asked.",
      "I designed an AI classification pipeline that scans every event description before publication, distinguishing genuine group-activity language from personal-ad patterns. A confidence threshold blocks bad posts at the gate so legitimate users never see them, while an appeal mechanism keeps the door open for false positives — and the labelled appeal data feeds back into the classifier as training signal.",
      "Misuse dropped dramatically after launch. Pre-publication design proved to be the right architectural call: it protected the product's intent without taxing legitimate users, and the appeal-driven retraining loop means the classifier keeps getting better as edge cases surface.",
    ],
    sections: [
      {
        heading: "Why pre-publication, not post-flag",
        body: [
          "The standard pattern is reactive: post is published, users flag it, moderators review. By the time the moderator reviews, the post has already been seen — sometimes by hundreds of users. Trust damage compounds.",
          "Pre-publication moderation inverts the flow: the post is held until classified. Latency cost is low (the classifier returns in <100ms), false negatives are tolerable (legitimate posts go through), and false positives have a clear escape hatch (appeal). The appeal data is the most valuable training signal in the system because it's labelled by the user themselves on borderline cases.",
        ],
      },
    ],
    stack: [
      "Python",
      "AI Classifier",
      "NLP",
      "Flutter",
      "MongoDB",
      "Firebase",
      "Vertex AI",
    ],
    features: [
      "Pre-publication AI classifier — bad posts never become visible",
      "Confidence-threshold gating to keep legitimate posts moving fast",
      "User appeal mechanism with labelled-data feedback loop",
      "Continuous classifier retraining from appeal data",
      "Geo-aware event creation and discovery in Flutter",
    ],
    metrics: [
      { label: "Misuse rate", value: "Dramatic drop" },
      { label: "Moderation lag", value: "Pre-publication" },
      { label: "Trust signal", value: "Restored" },
    ],
    thumbnail: "/architecture/migo.svg",
    hero: "/architecture/migo.svg",
    liveUrl: "#",
    githubUrl: "#",
    year: "2024",
    role: "Sole engineer · Trust & safety design",
    accent: "#10B981",
  },
];

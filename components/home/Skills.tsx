import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { SkillPill } from "./SkillPill";

const skills = [
  // Languages
  "Go",
  "Python",
  "TypeScript",
  "JavaScript",
  "C++",
  "C",
  "Java",
  "Kotlin",
  "Swift",
  "Dart",
  "Rust",
  "SQL",
  "Bash",
  // Frontend
  "React",
  "Next.js",
  "React Native",
  "Flutter",
  "Tailwind CSS",
  "Framer Motion",
  "Three.js",
  "WebGL",
  // Backend / APIs
  "Node.js",
  "FastAPI",
  "Express",
  "gRPC",
  "GraphQL",
  "REST",
  "WebSockets",
  // Data / Storage
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "OpenSearch",
  "Elasticsearch",
  "Kafka",
  "RabbitMQ",
  "Pinecone",
  "Weaviate",
  "Vector DBs",
  // Cloud / Infra
  "Docker",
  "Kubernetes",
  "AWS",
  "GCP",
  "Vercel",
  "Cloudflare",
  "Terraform",
  "GitHub Actions",
  "CI/CD",
  "Linux",
  "Nginx",
  // AI / ML
  "PyTorch",
  "TensorFlow",
  "Hugging Face",
  "LangChain",
  "RAG",
  "OpenAI",
  "Anthropic",
  "Vertex AI",
  "Gemini",
  "LlamaIndex",
  // Observability / Tooling
  "Prometheus",
  "Grafana",
  "OpenTelemetry",
  "Sentry",
  "Jest",
  "Playwright",
  "Figma",
  "Git",
];

export function Skills() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
      <div className="mb-12 lg:mb-16">
        <p className="font-mono text-[11px] tracking-[0.3em] text-primary mb-4">
          02 — TOOLBELT
        </p>
        <AnimatedHeading
          as="h2"
          text="My Stack"
          className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-balance underline-draw is-visible inline-block"
        />
      </div>

      <div className="flex flex-wrap gap-3 lg:gap-4 max-w-5xl">
        {skills.map((s, i) => (
          <SkillPill key={s} label={s} index={i} />
        ))}
      </div>
    </section>
  );
}

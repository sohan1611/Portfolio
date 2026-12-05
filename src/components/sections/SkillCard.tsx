import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { Bot, Cloud, Code2, Cpu, Database, Layers, Lock, Wrench } from "lucide-react";
import type { IconType } from "react-icons";
import { BiLogoJava } from "react-icons/bi";
import {
  SiC,
  SiClaude,
  SiCloudflare,
  SiDigitalocean,
  SiDocker,
  SiDuckdb,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGoogle,
  SiGooglecloud,
  SiGooglegemini,
  SiJavascript,
  SiLangchain,
  SiMaplibre,
  SiModelcontextprotocol,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpenai,
  SiPandas,
  SiPostgresql,
  SiPrisma,
  SiPydantic,
  SiPytest,
  SiPython,
  SiRailway,
  SiRazorpay,
  SiReact,
  SiRedis,
  SiRender,
  SiResend,
  SiScikitlearn,
  SiSentry,
  SiSqlalchemy,
  SiStreamlit,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTelegram,
  SiTypescript,
  SiUpstash,
  SiVercel,
  SiVitest,
} from "react-icons/si";

// react-icons 5.6.0 predates SiNeon; 5.7.0 cannot be adopted because it drops SiOpenai.
const SiNeonLocal: IconType = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 0V24l-9.365-8.045V24H0V0ZM2.942 21.087h8.751V9.563l9.365 8.204V2.919L2.942 2.914Z" />
  </svg>
);

const FG = "var(--foreground)";

// Brand marks and colours, carried over from the previous site. A skill without an entry
// (Groq, Playwright, NetworkX…: no mark in react-icons) shows as a plain chip.
const SKILL_MARKS: Record<string, { icon: IconType; colour: string }> = {
  "Python": { icon: SiPython, colour: "#3776AB" },
  "Next.js": { icon: SiNextdotjs, colour: FG },
  "TypeScript": { icon: SiTypescript, colour: "#3178C6" },
  "React": { icon: SiReact, colour: "#61DAFB" },
  "Node.js": { icon: SiNodedotjs, colour: "#5FA04E" },
  "JavaScript": { icon: SiJavascript, colour: "#F7DF1E" },
  "FastAPI": { icon: SiFastapi, colour: "#009688" },
  "Java": { icon: BiLogoJava, colour: "#F89820" },
  "Express.js": { icon: SiExpress, colour: FG },
  "C": { icon: SiC, colour: "#A8B9CC" },
  "Tailwind CSS": { icon: SiTailwindcss, colour: "#06B6D4" },
  "PostgreSQL": { icon: SiPostgresql, colour: "#4169E1" },
  "Supabase": { icon: SiSupabase, colour: "#3FCF8E" },
  "Neon": { icon: SiNeonLocal, colour: "#34D59A" },
  "Redis": { icon: SiRedis, colour: "#FF4438" },
  "Prisma ORM": { icon: SiPrisma, colour: FG },
  "SQLAlchemy": { icon: SiSqlalchemy, colour: "#D71F00" },
  "OpenAI API": { icon: SiOpenai, colour: FG },
  "Gemini API": { icon: SiGooglegemini, colour: "#8E75B2" },
  "Google OAuth": { icon: SiGoogle, colour: "#4285F4" },
  "Resend": { icon: SiResend, colour: FG },
  "Vercel": { icon: SiVercel, colour: FG },
  "Render": { icon: SiRender, colour: FG },
  "Railway": { icon: SiRailway, colour: FG },
  "Cloudflare": { icon: SiCloudflare, colour: "#F38020" },
  "Google Cloud Run": { icon: SiGooglecloud, colour: "#4285F4" },
  "Upstash": { icon: SiUpstash, colour: "#00E9A3" },
  "Git": { icon: SiGit, colour: "#F03C2E" },
  "GitHub": { icon: SiGithub, colour: FG },
  "GitHub Actions": { icon: SiGithubactions, colour: "#2088FF" },
  "Docker": { icon: SiDocker, colour: "#2496ED" },
  "LangGraph": { icon: SiLangchain, colour: FG },
  "LangChain": { icon: SiLangchain, colour: FG },
  "Streamlit": { icon: SiStreamlit, colour: "#FF4B4B" },
  "Pydantic": { icon: SiPydantic, colour: "#E92063" },
  "pandas": { icon: SiPandas, colour: "#E70488" },
  "NumPy": { icon: SiNumpy, colour: "#4DABCF" },
  "scikit-learn": { icon: SiScikitlearn, colour: "#F7931E" },
  "MapLibre GL": { icon: SiMaplibre, colour: "#4A90D9" },
  "DuckDB": { icon: SiDuckdb, colour: "#FFF000" },
  "Model Context Protocol": { icon: SiModelcontextprotocol, colour: FG },
  "Razorpay": { icon: SiRazorpay, colour: "#3395FF" },
  "Stripe": { icon: SiStripe, colour: "#635BFF" },
  "Telegram Bot API": { icon: SiTelegram, colour: "#26A5E4" },
  "DigitalOcean": { icon: SiDigitalocean, colour: "#0080FF" },
  "Cloudflare R2": { icon: SiCloudflare, colour: "#F38020" },
  "Pytest": { icon: SiPytest, colour: "#0A9EDC" },
  "Vitest": { icon: SiVitest, colour: "#6E9F18" },
  "Sentry": { icon: SiSentry, colour: "#9D7BEF" },
  "Claude Code": { icon: SiClaude, colour: "#D97757" },
  "OpenAI Codex": { icon: SiOpenai, colour: FG },
};

// One heading icon per skill group, keyed by the group titles in portfolioData.skillGroups.
const GROUP_ICONS: Record<string, LucideIcon> = {
  "Programming languages": Code2,
  "Frameworks & libraries": Layers,
  "Databases & ORM": Database,
  "AI & APIs": Cpu,
  "Authentication & integrations": Lock,
  "Cloud & deployment": Cloud,
  "Engineering tools": Wrench,
  "AI-assisted development": Bot,
};

export function skillGroupIcon(title: string): LucideIcon {
  return GROUP_ICONS[title] ?? Layers;
}

// The previous site's skill card: the card lifts with a copper glow on hover, and each chip
// lights its logo in the brand's own colour (with a soft glow) when pointed at. Touch screens
// have no hover, so there the logos show their colours from the start.
export function SkillCard({ title, items, icon: Icon }: { title: string; items: readonly string[]; icon: LucideIcon }) {
  return (
    <div className="h-full rounded-md border border-border bg-surface p-6 transition-[border-color,box-shadow,translate] duration-200 hover:border-primary hover:shadow-[0_0_20px_rgba(210,163,139,0.15)] motion-safe:hover:-translate-y-0.5 md:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span className="rounded-md bg-primary/10 p-2.5 text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((item) => {
          const mark = SKILL_MARKS[item];
          const SkillIcon = mark?.icon;
          return (
            <li
              key={item}
              style={mark ? ({ "--brand": mark.colour } as CSSProperties) : undefined}
              className="group/chip inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-hover/40 px-3 py-1.5 text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground"
            >
              {SkillIcon && (
                <SkillIcon
                  aria-hidden="true"
                  className="size-3.5 shrink-0 transition-[color,filter] duration-200 group-hover/chip:text-[var(--brand)] group-hover/chip:drop-shadow-[0_0_6px_var(--brand)] [@media(hover:none)]:text-[var(--brand)]"
                />
              )}
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

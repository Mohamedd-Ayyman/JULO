import React from "react";
import { Globe, Linkedin, Github } from "lucide-react";

const AUTHOR = {
  name: "Mohamed Ayman",
  links: [
    { label: "Portfolio", href: "https://mohamed-ayman.tech", icon: Globe },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-ayman-8787b0269", icon: Linkedin },
    { label: "GitHub", href: "https://github.com/Mohamedd-Ayyman", icon: Github },
  ],
};

/**
 * Credits — copyright line plus links to the author's portfolio, LinkedIn and GitHub.
 *
 * variant="full"    copyright line + labelled links (auth pages, right rail)
 * variant="compact" copyright line + icon-only links (sidebar)
 */
export default function Credits({ variant = "full", color = "var(--muted-2)", className = "" }) {
  const year = new Date().getFullYear();
  const compact = variant === "compact";

  return (
    <div className={`font-mono text-[10px] leading-relaxed ${className}`} style={{ color }}>
      <p className={compact ? "truncate" : ""}>
        © {year} {compact ? "" : <>JULO · Designed &amp; built by </>}
        <a
          href={AUTHOR.links[0].href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:opacity-80"
          style={{ color: "inherit" }}
        >
          {AUTHOR.name}
        </a>
        {compact ? "" : ". All rights reserved."}
      </p>
      <div className={`flex items-center ${compact ? "gap-3 mt-1.5" : "gap-3 mt-1 flex-wrap"}`}>
        {AUTHOR.links.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${AUTHOR.name} on ${label}`}
            title={label}
            className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity"
            style={{ color: "inherit" }}
          >
            <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
            {!compact && <span className="uppercase tracking-wider">{label}</span>}
          </a>
        ))}
      </div>
    </div>
  );
}

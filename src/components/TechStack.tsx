import { Code2, Database, Layers } from "lucide-react";
import { techStack, type TechGroup } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

function GroupIcon({ icon }: { icon: TechGroup["icon"] }) {
  if (icon === "code") {
    return <Code2 className="h-4 w-4 text-text" aria-hidden="true" />;
  }
  if (icon === "layers") {
    return <Layers className="h-4 w-4 text-text" aria-hidden="true" />;
  }
  return <Database className="h-4 w-4 text-text" aria-hidden="true" />;
}

export function TechStack() {
  return (
    <section id="tech-stack" className="py-20 sm:py-24 border-b border-border">
      <MotionReveal>
        <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
          Capabilities
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-text">
          Tech Stack &amp; Tools
        </h2>
      </MotionReveal>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {techStack.map((group, idx) => (
          <MotionReveal key={group.group} delay={idx * 0.05}>
            <SpotlightCard className="h-full">
              <div className="p-6 h-full">
                <div className="flex items-center gap-2.5">
                  <GroupIcon icon={group.icon} />
                  <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {group.group}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-border bg-bg px-3 py-1.5 font-mono text-xs text-text-muted hover:text-cta-text hover:bg-cta-bg hover:border-cta-bg transition-all duration-200 cursor-default"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}

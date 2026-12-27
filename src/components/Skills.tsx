import FadeIn from "./FadeIn";
import { skills } from "../constants";

export default function Skills() {
  return (
    <section id="skills" className="py-20 container-main">
      <FadeIn>
        <p className="font-sora text-t3 font-semibold text-fg-brand uppercase tracking-[0.08em] mb-2">
          Tech Stack
        </p>
        <h2 className="font-sora text-t11 md:text-t12 font-bold text-fg-neutral tracking-tight mb-10">
          기술 스택
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {skills.map((group, gi) => (
          <FadeIn key={group.category} delay={gi * 0.1}>
            <div className="rounded-r2 p-5 md:p-6 border bg-bg-layer-default border-stroke-neutral-muted">
              <p className="font-sora text-t3 font-semibold uppercase tracking-[0.06em] mb-4 text-fg-neutral-subtle">
                {group.category}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-sora text-t3 font-medium px-3.5 py-1.5 rounded-r1_5 border text-fg-neutral-muted bg-bg-layer-default border-stroke-neutral-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

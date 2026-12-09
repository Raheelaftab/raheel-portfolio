import { experienceHighlights } from "@/data/experience";

export function ExperienceHighlights() {
  return (
    <section className="space-y-4 py-8">
      <h3 className="text-2xl font-semibold tracking-tight">
        Experience Highlights
      </h3>
      <ul className="grid gap-3 md:grid-cols-2">
        {experienceHighlights.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border bg-card p-4 text-sm leading-relaxed text-card-foreground"
          >
            {item.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

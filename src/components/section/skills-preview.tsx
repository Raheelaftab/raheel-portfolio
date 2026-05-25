import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/data/skills";

export function SkillsPreview() {
  return (
    <section className="space-y-4 py-8">
      <h3 className="text-2xl font-semibold tracking-tight">Skills Snapshot</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {skillCategories.slice(0, 4).map((group) => (
          <div key={group.category} className="space-y-2 rounded-lg border p-4">
            <p className="font-medium">{group.category}</p>
            <div className="flex flex-wrap gap-2">
              {group.items.slice(0, 5).map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

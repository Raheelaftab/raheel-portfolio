import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { achievements } from "@/data/experience";

export function ExperienceHighlights() {
  return (
    <section className="space-y-4 py-8">
      <h3 className="text-2xl font-semibold tracking-tight">Experience Highlights</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {achievements.map((item) => (
          <Card key={item.metric}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="text-sm font-medium">{item.metric}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

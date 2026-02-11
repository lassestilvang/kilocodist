import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getIcon } from "@/lib/icons";
import { features } from "@/lib/constants";

export function Features() {
  return (
    <section id="features" className="py-24 bg-[#0a0a0a]">
      <Container>
        <SectionHeader
          eyebrow="Features"
          title="Everything you need to code faster"
          subtitle="Powerful features designed to integrate seamlessly with your Todoist workflow."
        />

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = getIcon(feature.icon);
            return (
              <Card key={feature.title} hover className="bg-[#111] border border-gray-800">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Settings, Bot, Users, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ModuleCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ModuleCard = ({ icon, title, description }: ModuleCardProps) => {
  return (
    <Card className="h-full bg-white">
      <CardHeader>
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardContent>
    </Card>
  );
};

const HowItWorksSection = () => {
  const modules = [
    {
      icon: <Settings className="h-6 w-6 text-primary" />,
      title: "Event Module",
      description:
        "Allows you to create your events and configure time, location, attractions, tickets, payment methods, lineup, Facebook pixel, and much more.",
    },
    {
      icon: <Bot className="h-6 w-6 text-primary" />,
      title: "Agent Module",
      description:
        "Allows you to create and test your AI agent for automated sales for each event before launching the event page. Create your customer service agent, autoresponders, conditional messages, and thousands of automation options.",
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: "CRM Module",
      description:
        "In our system, you have full access to your audience's registration and can use it for post-sale or remarketing actions.",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: "NPS Module",
      description:
        "Through our NPS (Net Promoter Score) module, you can evaluate your agents' service.",
    },
  ];

  return (
    <section className="w-full bg-white py-20" id="how-it-works">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Our comprehensive platform provides everything you need to create,
            manage, and optimize your AI-powered ticket sales system.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {modules.map((module, index) => (
            <ModuleCard
              key={index}
              icon={module.icon}
              title={module.title}
              description={module.description}
            />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Button size="lg" className="px-8 py-6 text-lg">
            Start Building Your Agent
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

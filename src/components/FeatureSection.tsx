import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Clock, MessageSquare, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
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

const FeatureSection = () => {
  const features = [
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "24/7 Immediate Support",
      description:
        "The AI agent responds instantly at any time of the day. This eliminates the need for a full-time human team. Reduces wait times, increasing conversion rates.",
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-primary" />,
      title: "Conversational and Intuitive Experience",
      description:
        "WhatsApp is a familiar environment for most users. Interacting with AI feels like a conversation with a human agent.",
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Instant Payment Generation",
      description:
        "Credit card with secure link generation with integrated checkout or Pix with copy and paste code or QR code directly in WhatsApp.",
    },
  ];

  return (
    <section className="w-full bg-slate-50 py-20" id="features">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Why Choose Our AI Ticket Agent?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Experience the future of ticket purchasing with our intelligent
            WhatsApp assistant that makes finding and booking tickets
            effortless.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        <div className="mt-12">
          <FeatureCard
            icon={<MessageSquare className="h-6 w-6 text-primary" />}
            title="CRM and Post-Sale Automation"
            description="Automatic payment confirmation. Sending tickets in PDF or QR code. Inclusion of buyers in WhatsApp groups or VIP lists. Reminders close to the event date. Customer information is kept by the producers."
          />
        </div>

        <div className="mt-16 flex justify-center">
          <Button size="lg" className="px-8 py-6 text-lg">
            Explore All Features
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;

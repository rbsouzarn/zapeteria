import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StarIcon } from "lucide-react";

interface TestimonialProps {
  quote: string;
  name: string;
  role: string;
  avatarUrl: string;
  rating?: number;
}

const TestimonialsSection = ({
  testimonials = [
    {
      quote:
        "The AI ticket agent found me front-row seats to a sold-out concert in seconds. I couldn't believe how easy it was!",
      name: "Sarah Johnson",
      role: "Music Enthusiast",
      avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      rating: 5,
    },
    {
      quote:
        "I was able to book last-minute tickets for my family vacation without any hassle. The personalized recommendations were spot on!",
      name: "Michael Chen",
      role: "Frequent Traveler",
      avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      rating: 5,
    },
    {
      quote:
        "As someone who attends a lot of events, this AI agent has saved me countless hours of searching for the best deals.",
      name: "Jessica Williams",
      role: "Event Planner",
      avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
      rating: 4,
    },
  ],
  title = "What Our Customers Say",
  subtitle = "Join thousands of satisfied users who have simplified their ticket buying experience",
  ctaText = "Start Your Journey",
  onCtaClick = () => {},
}) => {
  return (
    <section className="py-16 px-4 md:px-8 bg-slate-50 w-full">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card>
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <Avatar className="h-16 w-16 mb-4">
                        <AvatarImage
                          src={testimonial.avatarUrl}
                          alt={testimonial.name}
                        />
                        <AvatarFallback>
                          {testimonial.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex mb-4">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-4 w-4 ${i < (testimonial.rating || 5) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>

                      <blockquote className="mb-4 text-gray-700">
                        "{testimonial.quote}"
                      </blockquote>

                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">
                          {testimonial.role}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-6">
            <CarouselPrevious className="relative static mr-2" />
            <CarouselNext className="relative static ml-2" />
          </div>
        </Carousel>

        <div className="mt-12 flex justify-center">
          <Button
            size="lg"
            onClick={onCtaClick}
            className="px-8 py-6 text-lg h-auto"
          >
            {ctaText}
          </Button>
        </div>

        <div className="mt-16 flex flex-wrap justify-center items-center gap-8">
          <p className="text-sm font-medium text-gray-500 mr-4">Trusted by:</p>
          {["Company A", "Company B", "Company C", "Company D"].map(
            (company, index) => (
              <div
                key={index}
                className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all"
              >
                <div className="bg-gray-200 rounded-md px-6 py-3 text-gray-600 font-semibold">
                  {company}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

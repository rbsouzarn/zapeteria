import React from "react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img
              src="/images/zapeteria.png"
              alt="Zapeteria"
              className="h-8 w-auto"
            />
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Button
              variant="ghost"
              onClick={() => scrollToSection("hero")}
              className="text-sm font-medium hover:text-primary"
            >
              Home
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("features")}
              className="text-sm font-medium hover:text-primary"
            >
              Features
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("how-it-works")}
              className="text-sm font-medium hover:text-primary"
            >
              How It Works
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("signup")}
              className="text-sm font-medium hover:text-primary"
            >
              Get Started
            </Button>
          </nav>

          <div className="flex items-center">
            <Button onClick={() => scrollToSection("signup")} size="sm">
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

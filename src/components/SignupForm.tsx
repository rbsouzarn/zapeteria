import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { CheckCircle2 } from "lucide-react";

interface SignupFormProps {
  onSubmit?: (data: FormData) => void;
  isLoading?: boolean;
}

interface FormData {
  name: string;
  email: string;
  subscribe: boolean;
}

const SignupForm = ({ onSubmit, isLoading = false }: SignupFormProps = {}) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subscribe: true,
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      if (onSubmit) {
        onSubmit(formData);
      }
      setIsSubmitted(true);
      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        subscribe: true,
      });
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-white shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          Get Started Today
        </CardTitle>
        <CardDescription className="text-center">
          Sign up to access our AI ticket agent and start booking instantly.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {isSubmitted ? (
          <Alert className="bg-green-50 border-green-200 text-green-800">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <AlertDescription>
              Thank you for signing up! We'll be in touch shortly.
            </AlertDescription>
          </Alert>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "border-red-500" : ""}
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="subscribe"
                name="subscribe"
                checked={formData.subscribe}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({
                    ...prev,
                    subscribe: checked === true,
                  }))
                }
              />
              <Label htmlFor="subscribe" className="text-sm">
                Keep me updated with news and special offers
              </Label>
            </div>
          </form>
        )}
      </CardContent>

      {!isSubmitted && (
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : "Sign Up Now"}
          </Button>
        </CardFooter>
      )}

      <div className="px-6 pb-4 text-xs text-center text-gray-500">
        By signing up, you agree to our Terms of Service and Privacy Policy.
      </div>
    </Card>
  );
};

export default SignupForm;

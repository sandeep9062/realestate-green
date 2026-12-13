"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "@tanstack/react-router";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();

  const defaultValues: LoginFormValues = {
    email: "",
    password: "",
  };

  const form = useForm<LoginFormValues>({
    defaultValues,
    mode: "onBlur",
  });

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
    reset,
  } = form;

  const onSubmit = async (data: LoginFormValues) => {
    // TODO: Implement actual login logic with API call
    // For now, redirect to dashboard
    navigate("/dashboard" as any);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-md space-y-6">
        <div>
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-center text-foreground">
            Welcome back
          </h2>
          <p className="text-sm text-muted-foreground text-center">
            Sign in to your account
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                {...register("email", { required: "Email is required" })}
                type="email"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-[0.8rem] font-medium text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                {...register("password", { required: "Password is required" })}
                type="password"
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="text-[0.8rem] font-medium text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember me section */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="remember"
                className="border rounded-md shadow-sm focus:ring-2 focus:ring-primary focus:ring-offset-2 bg-background hover:border-input"
              />
              <span className="text-sm text-muted-foreground">
                Remember me
              </span>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </Form>

        {/* Divider or social login could go here */}

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <a
            href="/register"
            className="underline underline-offset-2 text-primary hover:text-primary-foreground"
          >
            Create account
          </a>
        </p>
      </div>
    </div>
  );
}

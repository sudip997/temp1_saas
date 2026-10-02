"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/Container";
import { Layers } from "lucide-react";
import { motion } from "motion/react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Full-width background */}
      <div className="absolute inset-0">
        <div className="pointer-events-none absolute inset-0 bg-size-[40px_40px] select-none bg-[linear-gradient(to_right,#E4E4E7_1px,transparent_1px),linear-gradient(to_bottom,#E4E4E7_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#19191C_1px,transparent_1px),linear-gradient(to_bottom,#19191C_1px,transparent_1px)]" />
      </div>

      {/* Indigo glow */}
      {/* <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" /> */}

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-10 h-90 bg-radial-[at_50%_80%] from-blue-400/50 via-primeblue/10 via-50% to-transparent to-90%" />

      <Container className="relative min-h-screen flex items-center">
        <div className="mx-auto max-w-2xl text-center flex flex-col items-center">
          {/* Animated border */}
          {/* Badge */}

          <span className="bg-background border border-gray-200/70 dark:border-gray-800/70 rounded-xl px-3 pt-1 pb-0.5">
            <span className="relative z-20 inline-flex items-center bg-background text-sm font-medium text-gray-900/50 dark:text-gray-300/50 shimmer">
              {/* <Sparkle className="mr-1 h-4 w-4 text-blue-500/50" /> */}
              <Layers className="mr-2 h-4 w-4 text-blue-500/80" />
              Our new platform helps you build better products
            </span>
          </span>

          <h1 className="text-6xl tracking-tight text-gray-900/85 dark:text-gray-100 font-semibold mt-6">
            Welcome to our SaaS platform
          </h1>
          <p className="mt-6 text-gray-600/85 dark:text-gray-300/70 font-medium mx-auto max-w-xl">
            Our platform provides powerful tools to help businesses streamline
            their operations, increase productivity, and drive growth with
            intuitive features designed for modern teams.
          </p>
          <div className="flex justify-center gap-3 mt-7">
            <Button
              size="xl"
              className="rounded-lg bg-primeblue text-gray-50 text-md"
            >
              Get started
            </Button>
            <Button
              size="xl"
              className="border border-gray-500/50 bg-white text-gray-900 rounded-lg text-md"
            >
              Learn more
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

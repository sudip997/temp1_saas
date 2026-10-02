"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/Container";
import { ArrowRight, Check, Layers, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden mb-20">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Grid */}
        {/* Vertical grid */}

        <div
          className="
            pointer-events-none absolute inset-0
            bg-size-[40px_40px]
            bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px)]
            dark:bg-[linear-gradient(to_right,#19191c_1px,transparent_1px)]
          "
        />

        {/* Horizontal grid */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-size-[40px_40px]
            bg-[linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]
            dark:bg-[linear-gradient(to_bottom,#19191c_1px,transparent_1px)]
          "
        />

        {/* Top fade */}
        <div className="absolute inset-x-0 top-0 h-30 bg-linear-to-b from-background to-transparent" />

        {/* Bottom blue glow */}
        <div
          className="
            absolute left-1/2 top-[55%]
            h-150 w-150
            -translate-x-1/2
            rounded-full
            bg-blue-500/15
            blur-[120px]
            dark:bg-blue-500/10     
          "
        />

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-background via-background/70 to-transparent" />
      </div>

      <Container className="relative">
        <div className="flex min-h-[calc(100svh-4rem)] flex-col items-center pt-24 text-center md:pt-28">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="absolute -inset-px rounded-xl bg-linear-to-r from-blue-500/40 via-indigo-500/20 to-blue-500/40 blur-[2px]" />

            <div className="relative inline-flex items-center rounded-2xl border border-gray-200/80 bg-background/90 px-3 py-1.5 text-sm font-medium text-gray-600 backdrop-blur-sm dark:border-gray-800/80 dark:text-gray-300">
              <Layers className="mr-2 h-4 w-4 text-blue-500" />

              <span>Introducing our new platform</span>

              <ArrowRight className="ml-2 h-3.5 w-3.5 text-gray-400" />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="
              mt-7
              max-w-4xl
              text-5xl
              font-semibold
              leading-[1.05]
              tracking-[-0.04em]
              text-gray-950
              sm:text-6xl
              md:text-7xl
              dark:text-white
            "
          >
            Build better products.
            <br />
            <span className="bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Ship them faster.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="
              mt-6
              max-w-2xl
              text-base
              leading-7
              text-gray-600
              sm:text-lg
              dark:text-gray-300/70
            "
          >
            Everything your team needs to plan, build, and grow better products.
            Powerful tools designed for modern teams that move fast.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              size="xl"
              className="group rounded-lg bg-primeblue px-6 text-base text-white shadow-lg shadow-blue-500/25 hover:bg-primeblue/80 hover:shadow-blue-500/35 border-none"
            >
              Get started
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>

            <Button
              size="xl"
              variant="outline"
              className="
                rounded-lg
                border
                border-gray-300
                bg-background/80
                hover:text-gray-600/90
                hover:bg-background/60
                px-6
                text-base
                backdrop-blur-sm
                dark:border-gray-700
                dark:bg-background/80
                dark:hover:bg-background/60
                dark:hover:text-gray-300/90
              "
            >
              Learn more
            </Button>
          </motion.div>

          {/* Product Preview */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.45,
              ease: "easeOut",
            }}
            className="relative mt-20 w-full max-w-5xl"
          >
            {/* Glow behind product */}
            <div className="absolute left-1/2 top-1/2 h-80 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[100px] dark:bg-blue-500/15" />

            {/* Floating metric card - left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                -left-2
                top-16
                z-20
                hidden
                rounded-xl
                border
                border-gray-200
                dark:border-gray-800
                bg-background/90
                p-3
                text-left
                shadow-xl
                backdrop-blur-md
                sm:block
                md:-left-8
              "
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>

                <div>
                  <p className="text-[10px] text-muted-foreground">Revenue</p>
                  <p className="text-sm font-semibold">$48,240</p>
                </div>
              </div>
            </motion.div>

            {/* Floating status card - right */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                -right-2
                top-32
                z-20
                hidden
                rounded-xl
                border
                border-gray-200
                dark:border-gray-800
                bg-background/90
                px-4
                py-3
                shadow-xl
                backdrop-blur-md
                sm:block
                md:-right-8
              "
            >
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500/10">
                  <Check className="h-3.5 w-3.5 text-green-500" />
                </div>

                <div>
                  <p className="text-xs font-medium">All systems operational</p>
                  <p className="text-[10px] text-muted-foreground">
                    Updated just now
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Browser window */}
            <div
              className="
                relative
                overflow-hidden
                rounded-2xl
                border
                border-gray-200/80
                bg-background/90
                text-left
                shadow-2xl
                shadow-blue-500/10
                backdrop-blur-xl
                dark:border-gray-800
              "
            >
              {/* Browser header */}
              <div className="flex h-11 items-center border-b border-gray-200/80 px-4 dark:border-gray-800">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-700" />
                </div>

                <div className="mx-auto hidden h-6 w-72 rounded-md bg-gray-100 dark:bg-gray-900 sm:block" />
              </div>

              {/* Dashboard */}
              <div className="grid min-h-80 grid-cols-[150px_1fr] sm:grid-cols-[180px_1fr]">
                {/* Sidebar */}
                <div className="border-r border-gray-200/80 p-4 dark:border-gray-800">
                  <div className="mb-8 flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primeblue">
                      <Sparkles className="h-3.5 w-3.5 text-white" />
                    </div>

                    <div className="hidden h-3 w-16 rounded bg-gray-200 dark:bg-gray-800 sm:block" />
                  </div>

                  <div className="space-y-2">
                    {[1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        className={`h-8 rounded-md ${
                          item === 1 ? "bg-blue-500/10" : "bg-transparent"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Main dashboard */}
                <div className="p-5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="h-4 w-28 rounded bg-gray-900/10 dark:bg-white/10" />
                      <div className="mt-2 h-3 w-40 rounded bg-gray-900/5 dark:bg-white/5" />
                    </div>

                    <div className="hidden h-8 w-20 rounded-md bg-primeblue/10 sm:block" />
                  </div>

                  {/* Stats */}
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-gray-200/70 p-4 dark:border-gray-800"
                      >
                        <div className="h-2.5 w-12 rounded bg-gray-900/10 dark:bg-white/10" />
                        <div className="mt-3 h-5 w-20 rounded bg-gray-900/10 dark:bg-white/10" />
                        <div className="mt-3 h-2 w-14 rounded bg-green-500/30" />
                      </div>
                    ))}
                  </div>

                  {/* Chart */}
                  <div className="mt-4 rounded-xl border border-gray-200/70 p-4 dark:border-gray-800">
                    <div className="flex items-center justify-between">
                      <div className="h-3 w-20 rounded bg-gray-900/10 dark:bg-white/10" />
                      <div className="h-3 w-12 rounded bg-gray-900/5 dark:bg-white/5" />
                    </div>

                    <div className="mt-6 flex h-28 items-end gap-2">
                      {[35, 50, 42, 68, 55, 75, 62, 88, 72, 95, 80, 100].map(
                        (height, index) => (
                          <motion.div
                            key={index}
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{
                              duration: 0.7,
                              delay: 0.8 + index * 0.04,
                            }}
                            className="flex-1 rounded-t-sm bg-blue-500/20"
                          />
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom fade over product */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

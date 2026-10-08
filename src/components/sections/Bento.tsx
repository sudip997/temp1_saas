"use client";

import { Container } from "../Container";
import OrbitingCircle from "../orbiting-circle";
import { BentoCard } from "./bento-card";
import { motion } from "motion/react";
import OrbitingCircles from "../orbiting-circles";
// import { Zap, Send, Mail, Atom, Aperture, Webhook, Phone } from "lucide-react";
import {
  IconBrandDocker,
  IconBrandNextjs,
  IconBrandNotion,
  IconBrandPrisma,
  IconBrandReact,
  IconBrandWhatsapp,
  IconDatabase,
  IconMail,
} from "@tabler/icons-react";
import { AIActions } from "../ai-actions";
import CommandWindow from "../command-window";
import { Heading } from "../Heading";
import { Description } from "../Description";
import { BentoGraph } from "../bento-graph";
import { Logo } from "../Logo";

export const Bento = () => {
  const innerIcons = [IconDatabase, IconBrandReact, IconMail, IconBrandPrisma];
  const outerIcons = [
    IconMail,
    IconBrandNotion,
    IconBrandNextjs,
    IconBrandWhatsapp,
    IconBrandDocker,
  ];

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="text-center mb-14">
          <Heading>Engineering Made Easy</Heading>
          <Description>
            Simplifying complex engineering tasks with intuitive tools and
            seamless integration.
          </Description>
        </div>
        <div className="grid grid-cols-2 gap-5 my-10">
          <div className="flex flex-col gap-5">
            <BentoCard className="px-12 py-9">
              <BentoGraph />

              <h3 className="font-semibold text-lg">Unified Metrics</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                See your MRR and active users in one clean, unified view - No
                more switching tabs
              </p>
            </BentoCard>

            <BentoCard className="px-12 pb-9">
              <div
                className="pb-6"
                style={{
                  maskImage:
                    "linear-gradient(to top, transparent 1%, black, black)",
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 1%, black, black)",
                }}
              >
                <AIActions />
              </div>
              <h3 className="font-semibold text-lg">AI Growth Insights</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                Actionable suggestions from your data, without digging into
                spreadsheets or dashboards.
              </p>
            </BentoCard>
          </div>
          <div className="flex flex-col gap-5">
            <BentoCard className="px-12 py-9">
              <CommandWindow />
              <h3 className="font-semibold text-lg">Agent Workspace</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                Collaborate with your AI agent in a dedicated workspace designed
                for seamless interaction and productivity.
              </p>
            </BentoCard>
            <BentoCard className="px-12 pb-9 overflow-hidden">
              <div
                style={{
                  maskImage:
                    "linear-gradient(to top, transparent 25%, black, black, black)",
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 25%, black, black, black)",
                }}
              >
                <OrbitingCircles
                  clipHeight={400}
                  centerContent={<Logo />}
                  inner={{
                    radius: 110,
                    duration: 20,
                    dotSize: 26,
                    renderDot: (i) => {
                      const Icon = innerIcons[i];
                      return (
                        <div className="rounded-full p-2 border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary/80" />
                        </div>
                      );
                    },
                  }}
                  outer={{
                    radius: 200,
                    duration: 30,
                    dotSize: 30,
                    renderDot: (i) => {
                      const Icon = outerIcons[i];
                      return (
                        <div className="rounded-full p-2 border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex items-center justify-center">
                          <Icon className="w-7 h-7 text-primary/80" />
                        </div>
                      );
                    },
                  }}
                />
              </div>
              <div className="-mt-10">
                <h3 className="font-semibold text-lg">Integrates Everywhere</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                  Work with the tools you already use and love. Connect your
                  favorite apps and services for a seamless workflow.
                </p>
              </div>
            </BentoCard>
          </div>
        </div>
      </Container>
    </section>
  );
};

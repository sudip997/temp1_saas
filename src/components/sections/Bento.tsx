"use client";

import { Globe } from "lucide-react";
import { Container } from "../Container";
import OrbitingCircle from "../orbiting-circle";
import { BentoCard } from "./bento-card";
import { motion } from "motion/react";
import OrbitingCircles from "../orbiting-circle2";
import { Zap, Send, Mail, Atom, Aperture, Webhook, Phone } from "lucide-react";
import { AIActions } from "../ai-actions";
import CommandWindow from "../command-window";
import { Heading } from "../Heading";
import { Description } from "../Description";
import { BentoGraph } from "../bento-graph";

export const Bento = () => {
  const innerIcons = [Webhook, Atom, Mail, Zap];
  const outerIcons = [Mail, Zap, Phone, Send, Aperture];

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
              {/* <OrbitingCircle
              radius={80}
              duration={6}
              clipHeight={100}
              centerContent={<Globe className="w-6 h-6 text-white" />}
              dotContent={<span className="text-xs">✦</span>}
            /> */}
              <OrbitingCircles
                clipHeight={400}
                inner={{
                  radius: 90,
                  duration: 10,
                  dotSize: 26,
                  renderDot: (i) => {
                    const Icon = innerIcons[i];
                    return (
                      <Icon className="w-5 h-5 text-primary/75 transform rotate-180" />
                    );
                  },
                }}
                outer={{
                  radius: 150,
                  duration: 20,
                  dotSize: 30,
                  renderDot: (i) => {
                    const Icon = outerIcons[i];
                    return <Icon className="w-6 h-6 text-primary/75" />;
                  },
                }}
              />
              <h3 className="font-semibold text-lg">Integrates Everywhere</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                Work with the tools you already use and love. Connect your
                favorite apps and services for a seamless workflow.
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
            <BentoCard className="px-12 pb-9">
              <AIActions />
              <h3 className="font-semibold text-lg">AI Growth Insights</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                Actionable suggestions from your data, without digging into
                spreadsheets or dashboards.
              </p>
            </BentoCard>
          </div>
        </div>
      </Container>
    </section>
  );
};

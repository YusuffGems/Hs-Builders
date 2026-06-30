"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary-950">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
          alt="HS Builders construction site"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-secondary-950/70 to-secondary-950/30" />
      </div>

      <Container className="relative flex min-h-[88vh] flex-col items-start justify-center py-24">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
        >
          16+ Years of Building Excellence
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Building Spaces That <span className="text-gradient">Inspire</span> Life
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-secondary-200"
        >
          HS Builders & Interior delivers premium construction and interior design
          across residential, commercial, and renovation projects — engineered for
          durability, designed for elegance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link href="/contact">
            <Button size="lg">
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/projects">
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-secondary-900">
              <PlayCircle className="h-4 w-4" /> View Our Projects
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}

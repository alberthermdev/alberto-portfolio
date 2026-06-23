"use client";

import { motion } from "framer-motion";
import { Mail, CodeXml, Globe, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { AmbientScene } from "@/presentation/components/ui/scenes/ambient-scene";

export function Contact() {
  const { t } = useLocale();

  const links = [
    {
      label: t.contact.emailLabel,
      href: "mailto:alberto.hermosillo.dev@gmail.com",
      icon: Mail,
      description: t.contact.emailDesc,
    },
    {
      label: t.contact.githubLabel,
      href: "https://github.com/alberthermdev",
      icon: CodeXml,
      description: t.contact.githubDesc,
    },
    {
      label: t.contact.linkedinLabel,
      href: "https://linkedin.com/in/alberto-hermosillo",
      icon: Globe,
      description: t.contact.linkedinDesc,
    },
  ];

  return (
    <section id="contact" className="relative py-16 md:py-24 lg:py-32">
      <AmbientScene variant="contact" />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-neutral-100 md:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-lg text-neutral-500">
            {t.contact.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" as const }}
          className="mx-auto mt-12 flex flex-wrap justify-center gap-4"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900/20 px-5 py-4 transition-all duration-200 hover:border-neutral-700 hover:bg-neutral-900/40"
            >
              <link.icon size={18} className="text-neutral-400" />
              <div className="text-left">
                <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-200">
                  {link.label}
                  <ArrowUpRight
                    size={12}
                    className="text-neutral-600 transition-colors group-hover:text-neutral-400"
                  />
                </div>
                <p className="text-xs text-neutral-600">{link.description}</p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

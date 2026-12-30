"use client";

import { useEffect, useState } from "react";

import { ContactSection } from "../components/ContactSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { Hero } from "../components/Hero";
import { InvestTrackCase } from "../components/InvestTrackCase";
import { Navbar } from "../components/Navbar";
import { ProjectsSection } from "../components/ProjectsSection";
import { content, type Lang } from "../content";

export default function Page() {
  const [lang, setLang] = useState<Lang>("pt");
  const c = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  return (
    <>
      <Navbar lang={lang} setLang={setLang} nav={c.nav} themeLabels={c.theme} />
      <main>
        <Hero hero={c.hero} />
        <InvestTrackCase c={c.case} />
        <ExperienceSection e={c.experience} />
        <ProjectsSection p={c.projects} />
        <ContactSection c={c.contact} />
      </main>
    </>
  );
}

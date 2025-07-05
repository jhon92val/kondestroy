"use client";

import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useI18n } from './i18n-provider';

const SkillBar = ({ label, value }: { label: string; value: number }) => (
  <div>
    <p className="text-sm text-neutral-600 mb-1.5">{label}</p>
    <div className="w-full bg-neutral-200 rounded-full h-[5px]">
      <div className="bg-neutral-400 h-full rounded-full" style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

export function AboutSection() {
  const { t } = useI18n();

  const skills = {
    programming: t('AboutSection.accordion.programmingSkills.skills') || [],
    languages: t('AboutSection.accordion.languageSkills.skills') || [],
  };

  const personalDetails = t('AboutSection.accordion.personalDetails.details') || [];

  return (
    <section className="bg-background text-foreground w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-24 items-start">
          {/* Left Side: Bio */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-primary"></div>
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-muted-foreground">
                  {t('AboutSection.name')}
                </h3>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                <span className="font-light text-foreground/80">Visual</span>
                <span className="font-extrabold text-foreground">Artist</span>
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {t('AboutSection.bio')}
            </p>
            <Link href="/about" className="inline-block text-sm font-bold tracking-[0.2em] uppercase text-foreground group pt-4">
              <span>{t('AboutSection.knowMore')}</span>
              <div className="w-1/2 h-px bg-primary mt-1 transition-transform duration-300 scale-x-0 group-hover:scale-x-100 origin-left"></div>
            </Link>
          </div>

          {/* Right Side: Accordion */}
          <div className="lg:col-span-2">
            <Accordion type="single" collapsible defaultValue="item-3" className="w-full space-y-1">
              <AccordionItem value="item-1" className="border-none rounded-sm overflow-hidden">
                <AccordionTrigger className="px-6 py-4 bg-[#EFEFEF] text-sm font-bold tracking-widest uppercase text-neutral-700 hover:no-underline data-[state=open]:bg-white data-[state=open]:text-primary rounded-sm transition-colors">
                  {t('AboutSection.accordion.personalDetails.title')}
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 pb-6 text-neutral-800">
                   <div className="pt-4 mt-2 border-t border-neutral-200">
                      <ul className="space-y-2">
                        {personalDetails.map((detail: {label: string, value: string}, index: number) => (
                          <li key={index} className="flex justify-between text-sm">
                            <span className="font-medium">{detail.label}</span>
                            <span className="font-light text-neutral-600">{detail.value}</span>
                          </li>
                        ))}
                      </ul>
                   </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-none rounded-sm overflow-hidden">
                <AccordionTrigger className="px-6 py-4 bg-[#EFEFEF] text-sm font-bold tracking-widest uppercase text-neutral-700 hover:no-underline data-[state=open]:bg-white data-[state=open]:text-primary rounded-sm transition-colors">
                  {t('AboutSection.accordion.programmingSkills.title')}
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 pb-6 text-neutral-800">
                   <div className="pt-4 mt-2 space-y-4 border-t border-neutral-200">
                    {skills.programming.map((skill: {name: string, level: number}, index: number) => (
                      <SkillBar key={index} label={skill.name} value={skill.level} />
                    ))}
                   </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-none rounded-sm overflow-hidden">
                <AccordionTrigger className="px-6 py-4 bg-[#EFEFEF] text-sm font-bold tracking-widest uppercase text-neutral-700 hover:no-underline data-[state=open]:bg-white data-[state=open]:text-primary rounded-sm transition-colors">
                  {t('AboutSection.accordion.languageSkills.title')}
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 pb-6 text-neutral-800">
                  <div className="pt-4 mt-2 space-y-4 border-t border-neutral-200">
                    {skills.languages.map((skill: {name: string, level: number}, index: number) => (
                        <SkillBar key={index} label={skill.name} value={skill.level} />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

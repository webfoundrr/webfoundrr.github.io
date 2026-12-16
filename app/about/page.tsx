import { Awards } from "@/components/about/awards";
import { Experience } from "@/components/about/experience";
import { Press } from "@/components/about/press";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Обо мне: фронтенд-разработчик и энтузиаст InfoSec",
  description:
    "Фронтенд-разработчик и энтузиаст информационной безопасности. Опыт, награды и контакты.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-[64rem] px-6 pt-20 pb-12 sm:px-10 sm:pt-28 sm:pb-16">
        <FadeIn delay={0.5}>
          <div className="border-foreground/5 bg-foreground/1.5 dark:bg-foreground/3 rounded-4xl border p-8 sm:p-12">
            <h1 className="text-foreground font-serif text-[1.75rem] font-medium tracking-tight sm:text-[2rem]">
              Привет! Я{" "}
              <span className="border-foreground/30 border-b pb-0.5">
                Марк Мухарамов
              </span>
              .
            </h1>
            <div className="text-foreground/75 mt-8 max-w-[46rem] space-y-6 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
              <p>
                <strong className="text-foreground font-semibold">
                  Фронтенд-разработчик и энтузиаст информационной безопасности
                </strong>
                . Строю мосты между сложными технологиями и пользователями:
                проектирую системы, которые работают быстро, выглядят отлично и
                легко поддерживаются.
              </p>
              <p>
                Мой подход держится на трёх принципах:{" "}
                <strong className="text-foreground font-semibold">
                  производительность
                </strong>
                ,{" "}
                <strong className="text-foreground font-semibold">
                  безопасность
                </strong>{" "}
                и{" "}
                <strong className="text-foreground font-semibold">
                  поддерживаемость
                </strong>{" "}
                — от архитектуры micro-frontends до аккуратных интерфейсов.
              </p>
              <p>
                Живу в{" "}
                <strong className="text-foreground font-semibold">
                  Екатеринбурге
                </strong>
                , открыт к предложениям и сотрудничеству. Участвую в
                CTF-соревнованиях в составе команд Zero-DayDucklings и CUSP
                Центрального университета, а также отвечаю за техническую часть
                Minecraft-сервера Центрального университета. Сейчас занимаю
                должность CTO в проекте CentralCamp, который развивается при
                поддержке ВДЦ «Океан».
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[64rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-x-8 lg:gap-x-10">
            <div className="flex flex-col gap-10">
              <Experience />
              <Awards />
            </div>
            <div className="flex flex-col gap-10">
              <Press />
              <Skills />
            </div>
            <div className="md:col-span-2">
              <Stack />
            </div>
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}

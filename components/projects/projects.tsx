import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Ghost,
  Globe,
  LayoutGrid,
  Package,
  ScrollText,
  Server,
  Ship,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";
import { ProjectCover, type ProjectImage } from "./project-cover";

/**
 * Selected public repositories verified on 2026-10-03, live websites and the CU
 * server collaboration. CU covers are supplied by the project author.
 */

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  gallery?: readonly ProjectImage[];
  url: string;
  linkLabel?: string;
};

const OG = "https://opengraph.githubassets.com/1/webfoundrr";
const OG_RATIO = 1200 / 630;

const PROJECTS: Project[] = [
  {
    id: "ekb-na-volnax",
    icon: Ship,
    iconLabel: "ekb-na-volnax.ru",
    title: "Сайт аренды яхты «Святитель Николай».",
    description:
      "Лендинг для прогулок под парусом в Екатеринбурге: галерея, тарифы, услуги, отзывы и переход к бронированию яхты на Верх-Исетском пруду.",
    meta: "Next.js · Екатеринбург",
    imageRatio: OG_RATIO,
    image: "https://ekb-na-volnax.ru/images/yacht-hero.jpg",
    imageAlt: "Яхта «Святитель Николай» на Верх-Исетском пруду в Екатеринбурге",
    imagePosition: "50% 75%",
    url: "https://ekb-na-volnax.ru",
    linkLabel: "сайт",
  },
  {
    id: "cu-mineclub-server",
    icon: Server,
    iconLabel: "MineClub × Клуб дизайнеров ЦУ",
    title: "Серверная сборка для совместной стройки.",
    description:
      "Коллаборация MineClub и Клуба дизайнеров Центрального университета: Minecraft-сервер для совместного строительства Центрального Телеграфа.",
    meta: "Minecraft 1.21.1 · Центральный университет",
    imageRatio: OG_RATIO,
    image: "/projects/cu-mineclub-server.webp",
    imageAlt:
      "Персонаж в интерьере Minecraft с тёплым светом и местами для участников",
    imagePosition: "50% 78%",
    url: "https://t.me/CuMineClub",
    linkLabel: "MineClub",
  },
  {
    id: "cu-resourcepack",
    icon: Package,
    iconLabel: "Ресурспак ЦУ",
    title: "Центральный университет внутри Minecraft.",
    description:
      "Ресурспак с айдентикой ЦУ: меню паузы, бейджи игроков и оформление коллаборации MineClub × Клуб дизайнеров. В репозитории — обычная версия и версия для ивента.",
    meta: "Resource Pack · Minecraft 1.21.1 · 2026",
    imageRatio: OG_RATIO,
    image: "/projects/cu-resourcepack-menu.webp",
    imageAlt: "Меню паузы Minecraft с логотипом Центрального университета",
    gallery: [
      {
        src: "/projects/cu-resourcepack-menu.webp",
        alt: "Меню паузы Minecraft с логотипом Центрального университета",
        caption: "Меню ЦУ",
        fit: "contain",
      },
      {
        src: "/projects/cu-resourcepack-tab.webp",
        alt: "TAB с бейджами игроков, логотипом ЦУ и информацией о коллаборации MineClub × DesignClub",
        caption: "TAB и бейджи игроков",
        fit: "contain",
      },
      {
        src: "/projects/cu-resourcepack-commands.webp",
        alt: "Оформление подсказок с командами для совместной стройки на сервере",
        caption: "Команды для стройки",
        fit: "contain",
      },
    ],
    url: "https://github.com/webfoundrr/CU-Mineclub-ResourcePack",
  },
  {
    id: "mineclub-vanilla-plus",
    icon: Package,
    iconLabel: "MineClub · «Ванила+»",
    title: "Сборка «Ванила+».",
    description:
      "Minecraft-сборка для MineClub: ванильный геймплей с расширениями, оптимизацией и полезными модами для игры на серверах Центрального университета.",
    meta: "Minecraft · сборка · 2026",
    imageRatio: OG_RATIO,
    image: "/projects/mineclub-vanilla-plus.png",
    imageAlt: "Обложка сборки «Ванила+» с зелёным градиентом",
    url: "https://t.me/CuMineClub",
    linkLabel: "MineClub",
  },
  {
    id: "mineclub-event-server",
    icon: Server,
    iconLabel: "MineClub · ивент-сервер",
    title: "Ивент-сервер с постройкой.",
    description:
      "Отдельный сервер под ивенты MineClub: мир с постройкой, механиками и подготовкой площадки для совместных мероприятий.",
    meta: "Minecraft · ивенты · 2026",
    imageRatio: OG_RATIO,
    image: "/projects/mineclub-event-server.png",
    imageAlt: "Обложка ивент-сервера MineClub с оранжевым градиентом",
    url: "https://t.me/CuMineClub",
    linkLabel: "MineClub",
  },
  {
    id: "cu-hide-and-seek-fnaf",
    icon: Ghost,
    iconLabel: "Прятки · FNAF",
    title: "«Прятки» для абитуриентов ЦУ в стиле FNAF.",
    description:
      "Онлайн-сборка пряток в стиле Five Nights at Freddy's для абитуриентов Центрального университета: атмосферные локации, механики погони и хоррор-настроение.",
    meta: "Minecraft · ивент · 2026",
    imageRatio: OG_RATIO,
    image: "/projects/cu-hide-and-seek-fnaf.png",
    imageAlt: "Обложка сборки пряток в стиле FNAF с тёмно-красными глазами",
    url: "https://t.me/CuMineClub",
    linkLabel: "MineClub",
  },
  {
    id: "pulse-monitor",
    icon: Activity,
    iconLabel: "pulse-monitor",
    title: "PulseMonitor — анализ таймингов асинхронных событий.",
    description:
      "Минималистичная JS-библиотека: отслеживает клики, fetch, long tasks и Web Workers, считает интервалы и находит аномалии по отклонению от эталонной модели.",
    meta: "JavaScript · 2026",
    imageRatio: OG_RATIO,
    image: `${OG}/pulse-monitor`,
    imageAlt: "PulseMonitor repository preview",
    url: "https://github.com/webfoundrr/pulse-monitor",
  },
  {
    id: "dano",
    icon: Trophy,
    iconLabel: "Dano",
    title: "DANO — анализ данных олимпиады «Изумруд».",
    description:
      "Сайт команды 15: участники, инструменты и подход к анализу данных с Python, Pandas, статистикой и визуализациями.",
    meta: "HTML · 2026",
    imageRatio: OG_RATIO,
    image: `${OG}/Dano`,
    imageAlt: "Dano repository preview",
    url: "https://github.com/webfoundrr/Dano",
  },
  {
    id: "protosite",
    icon: LayoutGrid,
    iconLabel: "protosite",
    title: "«Забота» — прототип сервиса для Т-Банка.",
    description:
      "Веб-прототип сервиса: интерфейс и пользовательский путь в работающем демо.",
    meta: "HTML · 2026",
    imageRatio: OG_RATIO,
    image: `${OG}/protosite`,
    imageAlt: "protosite repository preview",
    url: "https://github.com/webfoundrr/protosite",
  },
  {
    id: "aura-footwear",
    icon: ShoppingBag,
    iconLabel: "AURA / FOOTWEAR",
    title: "Каталог обуви с минималистичным интерфейсом.",
    description:
      "Концепт витрины: карточки товаров, фотографии, цены и кнопки добавления в корзину. Вёрстка на HTML и CSS.",
    meta: "HTML / CSS · 2026",
    imageRatio: OG_RATIO,
    image: `${OG}/wfewfe`,
    imageAlt: "Превью репозитория концепта AURA / FOOTWEAR",
    url: "https://github.com/webfoundrr/wfewfe",
  },
  {
    id: "avito-ctf",
    icon: Globe,
    iconLabel: "Avito CTF · Java",
    title: "CTF-задача с Java-плагином маркетплейса.",
    description:
      "Код для CTF-задачи: исследование ограничений сканера плагинов и Java Reflection.",
    meta: "Java · CTF · 2026",
    imageRatio: OG_RATIO,
    image: `${OG}/ctftask`,
    imageAlt: "Превью репозитория ctftask с Java-кодом для CTF",
    url: "https://github.com/webfoundrr/ctftask",
  },
  {
    id: "ctf-writeup",
    icon: ScrollText,
    iconLabel: "CTF write-up",
    title: "Райтап forensic-задачи с RareByteHub CTF.",
    description:
      "Пошаговый разбор: как расследовать цифровой след, какие инструменты сработали и где была зацепка.",
    meta: "CTF · 2026",
    imageRatio: OG_RATIO,
    image: `${OG}/What-Lies-Beneath-the-Surface-Write-UP`,
    imageAlt: "CTF write-up repository preview",
    url: "https://github.com/webfoundrr/What-Lies-Beneath-the-Surface-Write-UP",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-4 pb-8 text-center sm:pt-6 sm:pb-10">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              Мои проекты
            </h2>
            <p className="text-foreground/65 max-w-[33ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              Minecraft, веб-проекты и CTF — от идеи до рабочего результата.
            </p>
          </FadeIn>
        ) : null}

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border-foreground/8 focus-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              Все проекты
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn delay={Math.min(index * 0.06, 0.3)}>
      <article className="project-card border-foreground/8 bg-background flex flex-col gap-4 rounded-3xl border p-3 sm:p-3.5">
        <header>
          <Link
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.iconLabel} — открыть ${project.linkLabel ?? "GitHub"}`}
            className="focus-ring flex items-center gap-2.5 rounded-lg px-1 pt-2"
          >
            <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
              <Icon
                className="text-foreground h-3.5 w-3.5"
                aria-hidden="true"
              />
            </span>
            <span className="text-foreground text-sm font-medium tracking-tight">
              {project.iconLabel}
            </span>
            <ArrowUpRight
              className="text-foreground/40 ml-auto h-4 w-4"
              aria-hidden="true"
            />
          </Link>
        </header>

        <ProjectCover
          images={
            project.gallery ?? [
              {
                src: project.image,
                alt: project.imageAlt,
                position: project.imagePosition ?? "center",
              },
            ]
          }
          ratio={project.imageRatio}
          priority={index < 2}
        />

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-2 text-xs tracking-tight">
          <p className="text-foreground/50">{project.meta}</p>
          <Link
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring text-foreground/65 hover:text-foreground inline-flex items-center gap-1 rounded-sm transition-colors"
          >
            {project.linkLabel ?? "GitHub"}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </FadeIn>
  );
}

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Entry = {
  source: string;
  title: string;
  detail: string;
  date: string;
  url: string;
};

const ENTRIES: Entry[] = [
  {
    source: "ВДЦ «Океан»",
    title:
      "Звёздный час: в дружине-флотилии «Парус» церемония награждения собрала героев XII смены «Уверенное будущее»",
    detail:
      "Сертификат Школы подготовки вожатых «Исток» и статуэтка «Лучшие люди страны»",
    date: "14.11.2026",
    url: "https://okean.org/press-tsentr/news/zvezdnyi-cas-v-druzine-flotilii-parus-ceremoniia-nagrazdeniia-sobrala-geroev-xii-smeny-uverennoe-budushhee",
  },
  {
    source: "ВКонтакте",
    title: "Неделя славы победителей регионального этапа ВсОШ 2026",
    detail:
      "Упоминание в материале о победителях и призёрах регионального этапа",
    date: "2026",
    url: "https://vk.ru/wall-203389518_9177",
  },
  {
    source: "Коммерсантъ",
    title: "Центральный университет и Т-Банк завершили ИТ-смену в ВДЦ «Океан»",
    detail: "Проект «Центральный лагерь» (CentralCamp) стал призёром ИТ-смены",
    date: "04.12.2026",
    url: "https://kommersant.ru/doc/9163594",
  },
];

export function Press(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        СМИ
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li key={entry.url}>
              <a
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring bg-background border-foreground/5 hover:bg-foreground/3 dark:hover:bg-foreground/8 group flex items-start gap-3 rounded-3xl border px-4 py-3 transition-colors"
              >
                <div className="flex min-w-0 flex-col">
                  <span className="text-foreground/50 text-[12px] font-medium tracking-tight uppercase">
                    {entry.source}
                    <span className="text-foreground/30 mx-1.5">•</span>
                    <span className="text-foreground/40 normal-case">
                      {entry.date}
                    </span>
                  </span>
                  <span className="text-foreground mt-1 text-[16px] leading-snug font-semibold tracking-tight sm:text-[17px]">
                    {entry.title}
                  </span>
                  <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                    {entry.detail}
                  </span>
                </div>
                <ArrowUpRight
                  className="text-foreground/35 group-hover:text-foreground/70 mt-1 ml-auto h-4 w-4 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

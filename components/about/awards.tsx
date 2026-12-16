import type { ReactNode } from "react";

type Entry = {
  title: string;
  detail: string;
  period: string;
};

const ENTRIES: Entry[] = [
  {
    title: "Gold Apple CTF",
    detail:
      "1-е место · Уральский форум по кибербезопасности · все задачи решены за полчаса",
    period: "2026",
  },
  {
    title: "ВСОШ, региональный этап",
    detail: "Призёр регионального этапа по ИБ",
    period: "2026",
  },
  {
    title: "Кейс-чемпионат Deadline",
    detail: "Финалист",
    period: "2026",
  },
  {
    title: "DsgnSense",
    detail: "Полуфиналист",
    period: "2026",
  },
  {
    title: "Кубок Федерации (CTF)",
    detail: "44-е место · CUSP",
    period: "2026",
  },
  {
    title: "DefCamp CTF",
    detail: "19-е место · CUSP",
    period: "2026",
  },
  {
    title: "NotHackable CTF",
    detail: "3-е место · CUSP",
    period: "2026",
  },
  {
    title: "ИТ-смена Т-Банка — «Артек»",
    detail: "Участник",
    period: "2026",
  },
  {
    title: "ИТ-смена ЦУ и Т-Банка — ВДЦ «Океан»",
    detail: "Призёр · проект «Центральный лагерь»",
    period: "2026",
  },
  {
    title: "HSE CTF",
    detail: "19-е место в школьном зачёте, 52-е в общем · Zero-DayDucklings",
    period: "2026",
  },
];

const ROW_HEIGHT = 64;

export function Awards(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Награды
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.title}-${entry.period}`}
              className="bg-background border-foreground/5 flex items-center rounded-3xl border px-4 py-3"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.title}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.detail}
                  <span className="text-foreground/30 mx-2">•</span>
                  <span className="text-foreground/55">{entry.period}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { assetPath } from "@/lib/paths";
import { PortraitMorph } from "./portrait-morph";

const PORTRAIT_SRC = assetPath("/hero-cat.webp");
const PORTRAIT_HOVER_SRC = assetPath("/hero-cat-friendly-v2.webp");

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-44 pb-8 sm:px-10 sm:pt-56 sm:pb-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <FadeIn className="flex min-w-0 flex-col gap-4">
            <p className="text-foreground text-[20px] leading-tight font-medium tracking-tight">
              Привет, я Марк Мухарамов
            </p>

            <h1 className="text-foreground text-[clamp(2rem,4.2vw,3.125rem)] leading-[1.1] font-medium tracking-tight">
              <span className="block text-balance">Frontend Developer</span>
              <span className="block text-balance">
                &amp; InfoSec enthusiast
              </span>
            </h1>

            <p className="text-foreground/65 max-w-[38ch] text-[22px] leading-[1.4] tracking-tight">
              Разрабатываю фронтенд и веб-проекты — от идеи до рабочего
              результата. Фокус: производительность, безопасность,
              поддерживаемость.
            </p>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur className="flex min-w-0 justify-stretch md:justify-end">
            <div className="border-foreground/8 bg-background relative aspect-square w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm md:max-w-105">
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                <PortraitMorph
                  srcA={PORTRAIT_SRC}
                  srcB={PORTRAIT_HOVER_SRC}
                  alt="Рыжий кот-разработчик в худи"
                />
              </div>
            </div>
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}

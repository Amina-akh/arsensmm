import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { CtaStrip } from "@/components/CtaStrip";
import { Process } from "@/components/Process";
import { MoodboardSection } from "@/components/MoodboardSection";
import { Cases } from "@/components/Cases";
import { Pricing } from "@/components/Pricing";
import { ExtraServices } from "@/components/ExtraServices";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getAllCaseImages } from "@/lib/cases-from-fs";

/** Новые файлы в public/cases подхватываются без пересборки статики */
export const dynamic = "force-dynamic";

export default function Home() {
  const cases = getAllCaseImages();

  return (
    <>
      <Header />
      <main className="relative flex-1">
        <Hero />
        <About />
        <div className="py-5">
          <CtaStrip
            title="Без системы в соцсетях нет предсказуемых заявок"
            subtitle="Сначала разберём нишу и цель."
            button="Telegram"
          />
        </div>
        <Process />
        <div className="py-5">
          <CtaStrip
            title="Ниже: реальные кейсы с цифрами и визуалом"
            button="К кейсам"
            href="#cases"
          />
        </div>
        <Cases
          gidImages={cases.gid.urls}
          albinaImages={cases.albina.urls}
          faridImages={cases.farid.urls}
        />
        <MoodboardSection images={cases.moodboard} />
        <Pricing />
        <ExtraServices />
        <div className="py-5">
          <CtaStrip
            title="Тарифы и индивидуальный формат под ваш запрос"
            subtitle="Напишите в Telegram, отвечу с вариантами."
            button="Написать"
          />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

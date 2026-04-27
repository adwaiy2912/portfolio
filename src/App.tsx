import { WikiHeader } from "@/components/layout/WikiHeader";
import { PageTabs } from "@/components/layout/PageTabs";
import { LeftRailTOC } from "@/components/layout/LeftRailTOC";
import { Footer } from "@/components/layout/Footer";
import { ArticlePage } from "@/components/pages/ArticlePage";
import { TalkPage } from "@/components/pages/TalkPage";
import { useTab } from "@/hooks/useTab";

export default function App() {
  const { tab, setTab } = useTab();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <WikiHeader onLogoClick={() => setTab("article")} />
      <PageTabs tab={tab} setTab={setTab} />

      <div className="max-w-[1400px] mx-auto px-3 md:px-5 pb-10 mt-2">
        <div className="flex gap-6">
          {tab === "article" && <LeftRailTOC />}
          <main className="min-w-0 flex-1">
            {tab === "article" ? <ArticlePage /> : <TalkPage />}
          </main>
        </div>
      </div>

      <Footer />
    </>
  );
}

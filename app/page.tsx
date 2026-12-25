import { Suspense } from "react";
import Home from "./component/Home";
import QuickFact from "./pages/QuickFact";
import AboutWork from "./component/AboutWork";
import { getHome } from "@/services/homeService";

const PageContent = async () => {
  const homeData = await getHome();

  return (
    <>
      <Home data={homeData} />
      <QuickFact data={homeData} />
      <AboutWork data={homeData} />
    </>
  );
};

const Loader = () => (
  <div
    role="status"
    className="flex min-h-screen flex-col items-center justify-center gap-8 bg-aubergine"
  >
    <div className="relative flex h-28 w-28 items-center justify-center">
      <div className="absolute inset-0 animate-spin rounded-full border-2 border-champagne/15 border-t-champagne [animation-duration:1.2s]" />
      <div className="absolute inset-3 animate-spin rounded-full border border-dashed border-champagne/40 [animation-direction:reverse] [animation-duration:6s]" />
      <span className="font-serif text-2xl italic text-champagne">A.Y</span>
    </div>

    <div className="flex flex-col items-center gap-2">
      <p className="font-serif text-3xl italic text-pearl">Aarti Yadav</p>
      <p className="animate-pulse text-xs font-semibold uppercase tracking-[0.4em] text-champagne/70">
        Loading
      </p>
    </div>
  </div>
);

const Page = () => {
  return (
    <Suspense fallback={<Loader />}>
      <PageContent />
    </Suspense>
  );
};

export default Page;
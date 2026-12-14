import * as React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PortfolioLayout from "@/components/PortfolioLayout";
import { anubhavPortfolio } from "./data/anubhavPortfolio";

const CaseStudyPage = React.lazy(() => import("@/components/case-study/CaseStudyPage"));
const NotFoundSheet = React.lazy(() =>
  import("@/components/case-study/NotFoundSheet").then((m) => ({ default: m.NotFoundSheet }))
);

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#ecebe7",
        color: "#242426",
        fontFamily: "Poppins, system-ui, sans-serif",
      }}
    >
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <React.Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<PortfolioLayout {...anubhavPortfolio} />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<NotFoundSheet />} />
        </Routes>
      </React.Suspense>
    </BrowserRouter>
  );
}

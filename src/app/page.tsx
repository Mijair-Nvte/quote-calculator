"use client";

import {
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  Banknote,
  Building2,
  Check,
  CircleDollarSign,
  ClipboardCheck,
  Download,
  FileText,
  Home,
  Landmark,
  LineChart,
  MapPin,
  Plus,
  RefreshCw,
  Ruler,
  Save,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Trees,
  Wand2
} from "lucide-react";
import { useMemo, useState } from "react";
import { initialComparableSales } from "@/lib/comparables/comparable-engine";
import { calculateFinancials } from "@/lib/financial/engine";
import { createMockProperty } from "@/lib/property/property-service";
import { buildRiskProfile } from "@/lib/risk/risk-engine";
import { applyScenario } from "@/lib/scenario/scenario-engine";
import type {
  AnalysisCosts,
  ChecklistKey,
  FeasibilityProject,
  ProjectType,
  ScenarioInputs
} from "@/lib/types";
import { cx, formatCurrency, formatNumber, formatPercent } from "@/lib/utils";

const projectTypes: Array<{
  id: ProjectType;
  title: string;
  flow: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}> = [
  { id: "fix-flip", title: "Fix & Flip", flow: "Buy - Renovate - Sell", icon: Home },
  { id: "new-construction", title: "New Construction", flow: "Buy Land - Build - Sell", icon: Building2 },
  { id: "tear-down", title: "Tear Down", flow: "Buy - Demolish - Build - Sell", icon: Wand2 }
];

const costFields: Array<{ key: keyof AnalysisCosts; label: string; icon: React.ComponentType<{ size?: number }> }> = [
  { key: "purchasePrice", label: "Purchase Price", icon: BadgeDollarSign },
  { key: "closingCosts", label: "Closing Costs", icon: FileText },
  { key: "construction", label: "Construction", icon: Building2 },
  { key: "repairs", label: "Repairs", icon: Sparkles },
  { key: "demolition", label: "Demolition", icon: RefreshCw },
  { key: "architecture", label: "Architecture", icon: Ruler },
  { key: "engineering", label: "Engineering", icon: SlidersHorizontal },
  { key: "permits", label: "Permits", icon: ClipboardCheck },
  { key: "utilities", label: "Utilities", icon: Trees },
  { key: "insurance", label: "Insurance", icon: ShieldAlert },
  { key: "holdingCosts", label: "Holding Costs", icon: LineChart },
  { key: "taxes", label: "Taxes", icon: Landmark },
  { key: "interest", label: "Interest", icon: CircleDollarSign },
  { key: "loanAmount", label: "Loan Amount", icon: Banknote },
  { key: "loanFees", label: "Loan Fees", icon: FileText },
  { key: "points", label: "Points", icon: BadgeDollarSign },
  { key: "contingency", label: "Contingency", icon: ShieldAlert },
  { key: "sellingCosts", label: "Selling Costs", icon: LineChart },
  { key: "realEstateCommission", label: "Real Estate Commission", icon: Home },
  { key: "sellerAskingPrice", label: "Seller Asking Price", icon: MapPin }
];

const checklistLabels: Record<ChecklistKey, string> = {
  survey: "Survey",
  title: "Title Search",
  utilities: "Utilities",
  flood: "Flood Zone",
  wetlands: "Wetlands",
  zoning: "Zoning",
  permits: "Permits",
  insurance: "Insurance",
  quotes: "Construction Quotes",
  environmental: "Environmental",
  hoa: "HOA",
  exit: "Exit Strategy"
};

const steps = ["Property", "Project", "Costs", "Financial", "Risk", "Scenarios", "Report"];

export default function HomePage() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [project, setProject] = useState<FeasibilityProject>(() => createMockProperty());
  const [scenario, setScenario] = useState<ScenarioInputs>({
    salePriceChange: 0,
    constructionCostChange: 0,
    holdingMonthsChange: 0,
    interestRateChange: 0
  });
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const scenarioProject = useMemo(() => applyScenario(project, scenario), [project, scenario]);
  const financials = useMemo(() => calculateFinancials(scenarioProject), [scenarioProject]);
  const baseFinancials = useMemo(() => calculateFinancials(project), [project]);
  const risks = useMemo(() => buildRiskProfile(scenarioProject, financials), [scenarioProject, financials]);
  const completedItems = Object.values(project.checklist).filter(Boolean).length;

  const updateProject = <K extends keyof FeasibilityProject>(key: K, value: FeasibilityProject[K]) => {
    setProject((current) => ({ ...current, [key]: value }));
  };

  const updateCost = (key: keyof AnalysisCosts, value: number) => {
    setProject((current) => ({
      ...current,
      costs: {
        ...current.costs,
        [key]: Number.isFinite(value) ? value : 0
      }
    }));
  };

  const startNewAnalysis = () => {
    setProject(createMockProperty());
    setScenario({
      salePriceChange: 0,
      constructionCostChange: 0,
      holdingMonthsChange: 0,
      interestRateChange: 0
    });
    setSavedAt(null);
    setStep(0);
    setStarted(false);
  };

  const saveProject = () => {
    window.localStorage.setItem("loan2-3-feasibility-project", JSON.stringify(project));
    setSavedAt(new Date().toLocaleString());
  };

  if (!started) {
    return <SplashScreen onStart={() => setStarted(true)} />;
  }

  return (
    <main className="screen blueprint">
      <div className="shell relative z-10">
        <header className="no-print mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">LOAN2-3</p>
            <h1 className="mt-1 text-xl font-semibold text-slate-950">Project Feasibility Analyzer</h1>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-sm sm:flex">
            {steps.map((label, index) => (
              <button
                key={label}
                className={cx(
                  "h-8 min-w-8 rounded-full px-3 text-xs font-medium transition",
                  index === step ? "bg-slate-950 text-white" : "text-slate-500 hover:bg-slate-100"
                )}
                onClick={() => setStep(index)}
                type="button"
              >
                {index + 1}
              </button>
            ))}
          </div>
        </header>

        <section className="glass min-h-[78svh] rounded-[34px] p-5 sm:p-8">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-[#9d7e3d]">{steps[step]}</p>
              <h2 className="section-title mt-2 font-semibold text-slate-950">{screenTitle(step)}</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-500">{screenSubtitle(step)}</p>
          </div>

          {step === 0 && <PropertyScreen project={project} updateProject={updateProject} />}
          {step === 1 && <ProjectTypeScreen project={project} updateProject={updateProject} />}
          {step === 2 && <CostsScreen project={project} financials={baseFinancials} updateCost={updateCost} />}
          {step === 3 && <FinancialScreen financials={financials} project={scenarioProject} />}
          {step === 4 && (
            <RiskScreen
              checklist={project.checklist}
              completedItems={completedItems}
              risks={risks}
              updateChecklist={(key, value) =>
                setProject((current) => ({ ...current, checklist: { ...current.checklist, [key]: value } }))
              }
            />
          )}
          {step === 5 && (
            <ScenarioScreen
              baseFinancials={baseFinancials}
              financials={financials}
              scenario={scenario}
              setScenario={setScenario}
            />
          )}
          {step === 6 && (
            <ReportScreen
              completedItems={completedItems}
              financials={financials}
              project={scenarioProject}
              risks={risks}
              savedAt={savedAt}
              saveProject={saveProject}
              startNewAnalysis={startNewAnalysis}
            />
          )}
        </section>

        <footer className="no-print mt-5 flex items-center justify-between gap-3">
          <button
            className="inline-flex h-13 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300"
            disabled={step === 0}
            onClick={() => setStep((value) => Math.max(0, value - 1))}
            type="button"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <div className="flex flex-1 justify-center gap-1 sm:hidden">
            {steps.map((label, index) => (
              <span
                aria-label={label}
                className={cx("h-1.5 rounded-full transition-all", index === step ? "w-8 bg-slate-950" : "w-2 bg-slate-300")}
                key={label}
              />
            ))}
          </div>
          <button
            className="inline-flex h-13 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition hover:bg-slate-800"
            disabled={step === steps.length - 1}
            onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))}
            type="button"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </footer>
      </div>
    </main>
  );
}

function SplashScreen({ onStart }: { onStart: () => void }) {
  return (
    <main className="screen blueprint grid place-items-center bg-slate-950 text-white">
      <div className="relative z-10 flex min-h-[92svh] w-full max-w-md flex-col items-center justify-between rounded-[36px] border border-white/10 bg-[#0b172a]/94 px-6 py-9 shadow-2xl">
        <div />
        <div className="flex flex-col items-center text-center">
          <div className="grid size-64 place-items-center rounded-full border border-white/15 bg-white/[0.03] shadow-[inset_0_0_90px_rgba(255,255,255,0.08),0_30px_80px_rgba(0,0,0,0.28)]">
            <div className="grid size-44 place-items-center rounded-full border border-[#c8a96a]/50 bg-slate-950 shadow-[0_0_70px_rgba(200,169,106,0.18)]">
              <div>
                <p className="whitespace-nowrap text-3xl font-semibold tracking-[0.08em] sm:text-4xl">LOAN2-3</p>
                <p className="mt-2 text-xs uppercase tracking-[0.32em] text-[#d9c08b]">Analyzer</p>
              </div>
            </div>
          </div>
          <h1 className="mt-10 text-4xl font-semibold leading-none">Analyze Before You Invest</h1>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-300">Professional feasibility clarity for real estate projects.</p>
        </div>
        <button
          className="group grid size-32 place-items-center rounded-full border border-[#c8a96a]/40 bg-[#c8a96a] text-sm font-bold uppercase tracking-[0.18em] text-slate-950 shadow-[0_25px_70px_rgba(200,169,106,0.28)] transition hover:scale-[1.02]"
          onClick={onStart}
          type="button"
        >
          Start
          <ArrowRight className="transition group-hover:translate-x-1" size={24} />
        </button>
      </div>
    </main>
  );
}

function PropertyScreen({
  project,
  updateProject
}: {
  project: FeasibilityProject;
  updateProject: <K extends keyof FeasibilityProject>(key: K, value: FeasibilityProject[K]) => void;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <TextField label="Property Address" value={project.address} onChange={(value) => updateProject("address", value)} />
      <TextField label="Property Type" value={project.propertyType} onChange={(value) => updateProject("propertyType", value)} />
      <NumberField label="Year Built" value={project.yearBuilt} onChange={(value) => updateProject("yearBuilt", value)} />
      <NumberField label="Square Feet" value={project.squareFeet} onChange={(value) => updateProject("squareFeet", value)} />
      <NumberField label="Lot Size" value={project.lotSize} onChange={(value) => updateProject("lotSize", value)} />
      <NumberField label="Bedrooms" value={project.bedrooms} onChange={(value) => updateProject("bedrooms", value)} />
      <NumberField label="Bathrooms" value={project.bathrooms} onChange={(value) => updateProject("bathrooms", value)} />
      <NumberField label="Estimated Market Value" value={project.estimatedMarketValue} onChange={(value) => updateProject("estimatedMarketValue", value)} />
      <NumberField label="Tax Assessment" value={project.taxAssessment} onChange={(value) => updateProject("taxAssessment", value)} />
      <NumberField label="Last Sale" value={project.lastSale} onChange={(value) => updateProject("lastSale", value)} />
    </div>
  );
}

function ProjectTypeScreen({
  project,
  updateProject
}: {
  project: FeasibilityProject;
  updateProject: <K extends keyof FeasibilityProject>(key: K, value: FeasibilityProject[K]) => void;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {projectTypes.map(({ id, title, flow, icon: Icon }) => (
        <button
          className={cx(
            "card group min-h-64 p-6 text-left transition hover:-translate-y-1",
            project.projectType === id ? "border-[#c8a96a] bg-[#fffaf0] shadow-[0_24px_55px_rgba(200,169,106,0.24)]" : ""
          )}
          key={id}
          onClick={() => updateProject("projectType", id)}
          type="button"
        >
          <div className="grid size-14 place-items-center rounded-full bg-slate-950 text-white">
            <Icon size={27} />
          </div>
          <h3 className="mt-8 text-2xl font-semibold text-slate-950">{title}</h3>
          <p className="mt-3 text-sm text-slate-500">{flow}</p>
        </button>
      ))}
    </div>
  );
}

function CostsScreen({
  project,
  financials,
  updateCost
}: {
  project: FeasibilityProject;
  financials: ReturnType<typeof calculateFinancials>;
  updateCost: (key: keyof AnalysisCosts, value: number) => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="grid gap-4 md:grid-cols-2">
        {costFields.map(({ key, label, icon: Icon }) => (
          <label className="card flex items-center gap-3 p-4" key={key}>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-slate-950 text-white">
              <Icon size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</span>
              <input
                inputMode="decimal"
                onChange={(event) => updateCost(key, Number(event.target.value))}
                type="number"
                value={project.costs[key]}
              />
            </span>
          </label>
        ))}
      </div>
      <aside className="card h-fit p-6">
        <p className="text-sm font-medium text-[#9d7e3d]">Live Summary</p>
        <Metric label="Total Investment" value={formatCurrency(financials.totalInvestment)} />
        <Metric label="Cash Required" value={formatCurrency(financials.cashRequired)} />
        <Metric label="Loan To Cost" value={formatPercent(financials.loanToCost)} />
        <Metric label="Break Even Sale Price" value={formatCurrency(financials.breakEvenSalePrice)} />
      </aside>
    </div>
  );
}

function FinancialScreen({ financials, project }: { financials: ReturnType<typeof calculateFinancials>; project: FeasibilityProject }) {
  const metrics = [
    ["Cash Required", formatCurrency(financials.cashRequired)],
    ["Estimated Profit", formatCurrency(financials.estimatedProfit)],
    ["ROI", formatPercent(financials.returnOnInvestment)],
    ["Profit Margin", formatPercent(financials.profitMargin)],
    ["Break Even", formatCurrency(financials.breakEvenSalePrice)],
    ["Holding Time", `${project.holdingMonths} months`],
    ["Loan Amount", formatCurrency(financials.loanAmount)],
    ["Cost per SF", formatCurrency(financials.costPerSquareFoot)]
  ];

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map(([label, value]) => (
          <div className="card p-5" key={label}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
            <p className="mt-4 text-3xl font-semibold text-slate-950">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <p className="text-sm font-medium text-[#9d7e3d]">Investment Summary</p>
          <div className="mt-6 grid gap-3">
            <Bar label="Total Project Cost" value={financials.totalProjectCost} max={financials.estimatedSalePrice} />
            <Bar label="Estimated Sale Price" value={financials.estimatedSalePrice} max={financials.estimatedSalePrice} />
            <Bar label="Net Profit" value={Math.max(0, financials.netProfit)} max={financials.estimatedSalePrice} />
          </div>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-[#9d7e3d]">Offer Analyzer</p>
          <Metric label="Estimated Market Value" value={formatCurrency(project.estimatedMarketValue)} />
          <Metric label="Conservative Offer" value={formatCurrency(financials.conservativeOffer)} />
          <Metric label="Recommended Range" value={`${formatCurrency(financials.recommendedOfferLow)} - ${formatCurrency(financials.recommendedOfferHigh)}`} />
          <Metric label="Maximum Offer" value={formatCurrency(financials.maximumOffer)} />
        </div>
      </div>
      <Disclaimer />
    </div>
  );
}

function RiskScreen({
  checklist,
  completedItems,
  risks,
  updateChecklist
}: {
  checklist: FeasibilityProject["checklist"];
  completedItems: number;
  risks: ReturnType<typeof buildRiskProfile>;
  updateChecklist: (key: ChecklistKey, value: boolean) => void;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
      <div className="grid gap-4 md:grid-cols-2">
        {risks.map((risk) => (
          <div className="card p-5" key={risk.title}>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-slate-950">{risk.title}</h3>
              <span className="rounded-full bg-[#c8a96a]/15 px-3 py-1 text-xs font-semibold text-[#8d6d2e]">{risk.level}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-500">{risk.description}</p>
            <p className="mt-4 text-sm font-medium text-slate-900">Potential impact</p>
            <p className="mt-1 text-sm leading-6 text-slate-500">{risk.impact}</p>
            <p className="mt-4 text-sm font-medium text-slate-900">Possible mitigation</p>
            <p className="mt-1 text-sm leading-6 text-slate-500">{risk.mitigation}</p>
          </div>
        ))}
      </div>
      <aside className="card h-fit p-6">
        <p className="text-sm font-medium text-[#9d7e3d]">Due Diligence</p>
        <p className="mt-3 text-4xl font-semibold text-slate-950">{completedItems}/12</p>
        <div className="mt-6 grid gap-2">
          {Object.entries(checklistLabels).map(([key, label]) => (
            <label className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white/70 p-3" key={key}>
              <input
                checked={checklist[key as ChecklistKey]}
                className="size-5 accent-[#c8a96a]"
                onChange={(event) => updateChecklist(key as ChecklistKey, event.target.checked)}
                type="checkbox"
              />
              <span className="text-sm font-medium text-slate-700">{label}</span>
            </label>
          ))}
        </div>
      </aside>
    </div>
  );
}

function ScenarioScreen({
  baseFinancials,
  financials,
  scenario,
  setScenario
}: {
  baseFinancials: ReturnType<typeof calculateFinancials>;
  financials: ReturnType<typeof calculateFinancials>;
  scenario: ScenarioInputs;
  setScenario: React.Dispatch<React.SetStateAction<ScenarioInputs>>;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <div className="card p-6">
        <Slider label="Sale Price" max={25} min={-25} suffix="%" value={scenario.salePriceChange} onChange={(value) => setScenario((current) => ({ ...current, salePriceChange: value }))} />
        <Slider label="Construction Cost" max={30} min={-15} suffix="%" value={scenario.constructionCostChange} onChange={(value) => setScenario((current) => ({ ...current, constructionCostChange: value }))} />
        <Slider label="Holding Time" max={12} min={-6} suffix=" mo" value={scenario.holdingMonthsChange} onChange={(value) => setScenario((current) => ({ ...current, holdingMonthsChange: value }))} />
        <Slider label="Interest Rate" max={4} min={-2} suffix="%" value={scenario.interestRateChange} onChange={(value) => setScenario((current) => ({ ...current, interestRateChange: value }))} />
      </div>
      <aside className="card h-fit p-6">
        <p className="text-sm font-medium text-[#9d7e3d]">Instant Impact</p>
        <Metric label="Base Profit" value={formatCurrency(baseFinancials.netProfit)} />
        <Metric label="Scenario Profit" value={formatCurrency(financials.netProfit)} />
        <Metric label="Scenario ROI" value={formatPercent(financials.returnOnInvestment)} />
        <Metric label="Cash on Cash" value={formatPercent(financials.cashOnCashReturn)} />
      </aside>
    </div>
  );
}

function ReportScreen({
  completedItems,
  financials,
  project,
  risks,
  savedAt,
  saveProject,
  startNewAnalysis
}: {
  completedItems: number;
  financials: ReturnType<typeof calculateFinancials>;
  project: FeasibilityProject;
  risks: ReturnType<typeof buildRiskProfile>;
  savedAt: string | null;
  saveProject: () => void;
  startNewAnalysis: () => void;
}) {
  return (
    <div className="grid gap-5">
      <div className="no-print flex flex-wrap gap-3">
        <button className="inline-flex h-12 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-semibold text-white" onClick={() => window.print()} type="button">
          <Download size={18} />
          Export PDF
        </button>
        <button className="inline-flex h-12 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700" onClick={saveProject} type="button">
          <Save size={18} />
          Save Project
        </button>
        <button className="inline-flex h-12 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700" onClick={startNewAnalysis} type="button">
          <Plus size={18} />
          Start New Analysis
        </button>
        {savedAt && <span className="self-center text-sm text-slate-500">Saved {savedAt}</span>}
      </div>

      <article className="report-page card p-6 sm:p-10">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9d7e3d]">Preliminary Financial Feasibility Analysis</p>
          <h3 className="mt-3 text-3xl font-semibold text-slate-950">{project.address}</h3>
          <p className="mt-2 text-sm text-slate-500">Prepared by LOAN2-3 Project Feasibility Analyzer - {new Date().toLocaleDateString()}</p>
        </div>

        <ReportSection title="Executive Summary">
          <p>
            This analysis transforms available property information and user-provided assumptions into a structured financial feasibility
            view. The project shows estimated net profit of {formatCurrency(financials.netProfit)}, ROI of {formatPercent(financials.returnOnInvestment)}, and
            cash required of {formatCurrency(financials.cashRequired)} under the current scenario.
          </p>
        </ReportSection>

        <ReportGrid
          items={[
            ["Property Type", project.propertyType],
            ["Project Type", projectTypes.find((item) => item.id === project.projectType)?.title ?? project.projectType],
            ["Lot Size", `${formatNumber(project.lotSize)} ft²`],
            ["Estimated Market Value", formatCurrency(project.estimatedMarketValue)],
            ["Tax Assessment", formatCurrency(project.taxAssessment)],
            ["Last Sale", formatCurrency(project.lastSale)]
          ]}
          title="Property Information"
        />

        <ReportGrid
          items={[
            ["Total Investment", formatCurrency(financials.totalInvestment)],
            ["Total Project Cost", formatCurrency(financials.totalProjectCost)],
            ["Loan Amount", formatCurrency(financials.loanAmount)],
            ["Loan To Cost", formatPercent(financials.loanToCost)],
            ["Loan To Value", formatPercent(financials.loanToValue)],
            ["Break Even Sale Price", formatCurrency(financials.breakEvenSalePrice)],
            ["Profit Margin", formatPercent(financials.profitMargin)],
            ["Cash on Cash Return", formatPercent(financials.cashOnCashReturn)]
          ]}
          title="Investment Metrics"
        />

        <ReportSection title="Comparable Properties">
          <div className="grid gap-3 sm:grid-cols-2">
            {initialComparableSales.map((sale) => (
              <div className="rounded-2xl border border-slate-200 p-4" key={sale.address}>
                <p className="font-semibold text-slate-950">{sale.address}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {sale.distance} mi - {formatCurrency(sale.price)} - {formatCurrency(sale.pricePerSquareFoot)}/ft² - {sale.soldDate}
                </p>
                <p className="mt-2 text-sm text-slate-500">{sale.notes}</p>
              </div>
            ))}
          </div>
        </ReportSection>

        <ReportSection title="Risk Analysis">
          <div className="grid gap-3">
            {risks.slice(0, 6).map((risk) => (
              <div className="rounded-2xl border border-slate-200 p-4" key={risk.title}>
                <p className="font-semibold text-slate-950">
                  {risk.title} - {risk.level}
                </p>
                <p className="mt-1 text-sm text-slate-500">{risk.description}</p>
                <p className="mt-2 text-sm text-slate-500">Mitigation: {risk.mitigation}</p>
              </div>
            ))}
          </div>
        </ReportSection>

        <ReportGrid
          items={[
            ["Due Diligence Completed", `${completedItems}/12`],
            ["Estimated Sale Price", formatCurrency(financials.estimatedSalePrice)],
            ["Holding Cost", formatCurrency(financials.holdingCost)],
            ["Interest Carry", formatCurrency(financials.interestCarry)],
            ["Cost per Square Foot", formatCurrency(financials.costPerSquareFoot)],
            ["Current Date", new Date().toLocaleDateString()]
          ]}
          title="Scenario Analysis"
        />

        <ReportSection title="Assumptions Used">
          <p>
            The analysis uses mock property data, editable project cost assumptions, selected project type, estimated sale price,
            holding period, interest rate, and comparable market references prepared for version 1. Future integrations can replace
            the property, comparable, risk, and reporting engines without changing the user interface.
          </p>
        </ReportSection>

        <Disclaimer />
      </article>
    </div>
  );
}

function TextField({ label, onChange, value }: { label: string; onChange: (value: string) => void; value: string }) {
  return (
    <label className="card block p-4">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</span>
      <input onChange={(event) => onChange(event.target.value)} value={value} />
    </label>
  );
}

function NumberField({ label, onChange, value }: { label: string; onChange: (value: number) => void; value: number }) {
  return (
    <label className="card block p-4">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</span>
      <input inputMode="decimal" onChange={(event) => onChange(Number(event.target.value))} type="number" value={value} />
    </label>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-slate-100 py-4 last:border-b-0">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}

function Bar({ label, max, value }: { label: string; max: number; value: number }) {
  const width = `${Math.min(100, Math.max(3, (value / Math.max(max, 1)) * 100))}%`;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-semibold text-slate-950">{formatCurrency(value)}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-[#c8a96a]" style={{ width }} />
      </div>
    </div>
  );
}

function Slider({
  label,
  max,
  min,
  onChange,
  suffix,
  value
}: {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  suffix: string;
  value: number;
}) {
  return (
    <label className="block border-b border-slate-100 py-6 first:pt-0 last:border-b-0 last:pb-0">
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="text-lg font-semibold text-slate-950">{label}</span>
        <span className="rounded-full bg-slate-950 px-3 py-1 text-sm font-semibold text-white">
          {value > 0 ? "+" : ""}
          {value}
          {suffix}
        </span>
      </div>
      <input max={max} min={min} onChange={(event) => onChange(Number(event.target.value))} type="range" value={value} />
    </label>
  );
}

function ReportSection({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <section className="border-b border-slate-200 py-7">
      <h4 className="text-xl font-semibold text-slate-950">{title}</h4>
      <div className="mt-3 text-sm leading-7 text-slate-600">{children}</div>
    </section>
  );
}

function ReportGrid({ items, title }: { items: Array<[string, string]>; title: string }) {
  return (
    <ReportSection title={title}>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(([label, value]) => (
          <div className="rounded-2xl border border-slate-200 p-4" key={label}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p>
            <p className="mt-2 text-lg font-semibold text-slate-950">{value}</p>
          </div>
        ))}
      </div>
    </ReportSection>
  );
}

function Disclaimer() {
  return (
    <p className="fine-print mt-5">
      All calculations are estimates based on available information and user-provided assumptions. This report is not an appraisal,
      engineering report, legal opinion, investment recommendation, or lending commitment.
    </p>
  );
}

function screenTitle(step: number) {
  return [
    "What is the property?",
    "What is the project?",
    "What will it cost?",
    "What do the numbers imply?",
    "What needs verification?",
    "What changes the outcome?",
    "What should the report say?"
  ][step];
}

function screenSubtitle(step: number) {
  return [
    "Version 1 uses editable mock data and is ready for future API integrations.",
    "Choose one project model so the analysis can stay focused.",
    "Every assumption recalculates automatically as you type.",
    "A clean dashboard with the core investment metrics.",
    "Objective risks and due diligence items, without alarmist language.",
    "Move the sliders and watch the feasibility metrics update instantly.",
    "Generate a professional preliminary report for partners, investors, or lenders."
  ][step];
}

import type { FeasibilityProject, FinancialMetrics, RiskItem } from "@/lib/types";

export function buildRiskProfile(project: FeasibilityProject, financials: FinancialMetrics): RiskItem[] {
  const compactLot = project.lotSize > 0 && project.lotSize < 3000;
  const thinMargin = financials.profitMargin < 0.12;
  const highLeverage = financials.loanToCost > 0.75;

  return [
    {
      title: "Construction Risk",
      level: project.costs.construction > project.estimatedSalePrice * 0.55 ? "Review" : "Monitor",
      description: "Construction scope, materials, and labor pricing may vary from current assumptions.",
      impact: "Changes may increase total project cost and reduce estimated net profit.",
      mitigation: "Use written contractor quotes, inspect scope exclusions, and retain a contingency line item."
    },
    {
      title: "Holding Risk",
      level: project.holdingMonths > 9 ? "Review" : "Monitor",
      description: "Project duration affects taxes, insurance, utilities, maintenance, and financing carry.",
      impact: "Longer hold periods can raise the break even sale price.",
      mitigation: "Track a milestone schedule and rerun scenarios for delayed permit or construction timing."
    },
    {
      title: "Financing Risk",
      level: highLeverage ? "Review" : "Monitor",
      description: "Loan amount, fees, points, and rate assumptions materially affect cash required.",
      impact: "Different lender terms may change the cash requirement and cash-on-cash return.",
      mitigation: "Compare term sheets and confirm draw schedule, reserves, extension fees, and exit timing."
    },
    {
      title: "Permit Risk",
      level: "Verify",
      description: "Permit requirements can affect timing, design, and eligible use.",
      impact: "Unexpected requirements may add professional fees or delay the project.",
      mitigation: "Confirm required permits with the municipality before closing."
    },
    {
      title: "Zoning Risk",
      level: compactLot ? "Verify" : "Monitor",
      description: "Lot dimensions, setbacks, frontage, parking, and use requirements must be confirmed.",
      impact: "If the site needs a variance or redesign, project feasibility may change.",
      mitigation: "Request written zoning feedback and review the site plan against local requirements."
    },
    {
      title: "Flood Risk",
      level: "Verify",
      description: "Flood zone or wetlands constraints may affect insurability and site design.",
      impact: "Mitigation, elevation, or drainage work can increase cost.",
      mitigation: "Review FEMA maps, local wetlands data, survey notes, and insurance requirements."
    },
    {
      title: "Utility Risk",
      level: "Verify",
      description: "Water, sewer, power, gas, and curb cut availability are not assumed.",
      impact: "Connection costs can materially change total project cost.",
      mitigation: "Confirm service availability and connection fees with utility providers."
    },
    {
      title: "Market Risk",
      level: thinMargin ? "Review" : "Monitor",
      description: "Exit value depends on comparable sales, buyer demand, and timing.",
      impact: "Lower sale price or longer marketing time changes profit and return metrics.",
      mitigation: "Update comparable sales before acquisition and rerun sensitivity analysis."
    },
    {
      title: "Environmental Risk",
      level: "Verify",
      description: "Prior use, soil, buried materials, or site conditions may require additional review.",
      impact: "Testing or remediation can affect budget and timeline.",
      mitigation: "Order appropriate environmental diligence based on site history and lender requirements."
    }
  ];
}

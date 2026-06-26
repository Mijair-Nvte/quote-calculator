import type { FeasibilityProject, ScenarioInputs } from "@/lib/types";

export function applyScenario(project: FeasibilityProject, scenario: ScenarioInputs): FeasibilityProject {
  const nextHoldingMonths = Math.max(0, project.holdingMonths + scenario.holdingMonthsChange);
  const nextInterestRate = Math.max(0, project.interestRate + scenario.interestRateChange / 100);

  return {
    ...project,
    estimatedSalePrice: project.estimatedSalePrice * (1 + scenario.salePriceChange / 100),
    holdingMonths: nextHoldingMonths,
    interestRate: nextInterestRate,
    costs: {
      ...project.costs,
      construction: project.costs.construction * (1 + scenario.constructionCostChange / 100),
      contingency: project.costs.contingency * (1 + Math.max(0, scenario.constructionCostChange) / 200)
    }
  };
}

import type { FeasibilityProject, FinancialMetrics } from "@/lib/types";
import { safeDivide } from "@/lib/utils";

export function calculateFinancials(project: FeasibilityProject): FinancialMetrics {
  const costs = project.costs;
  const hardSoftCosts =
    costs.closingCosts +
    costs.construction +
    costs.repairs +
    costs.demolition +
    costs.architecture +
    costs.engineering +
    costs.permits +
    costs.utilities +
    costs.insurance +
    costs.taxes +
    costs.loanFees +
    costs.points +
    costs.contingency;
  const interestCarry = costs.interest || costs.loanAmount * project.interestRate * safeDivide(project.holdingMonths, 12);
  const holdingCost = costs.holdingCosts + interestCarry + costs.insurance + costs.taxes;
  const sellingCostTotal = costs.sellingCosts + costs.realEstateCommission;
  const totalInvestment = costs.purchasePrice + hardSoftCosts + costs.holdingCosts + interestCarry + sellingCostTotal;
  const totalProjectCost = costs.purchasePrice + hardSoftCosts + holdingCost;
  const loanAmount = Math.max(0, costs.loanAmount);
  const cashRequired = Math.max(0, totalInvestment - loanAmount);
  const estimatedSalePrice = project.estimatedSalePrice;
  const grossProfit = estimatedSalePrice - totalProjectCost;
  const netProfit = estimatedSalePrice - totalInvestment;
  const estimatedProfit = netProfit;
  const returnOnInvestment = safeDivide(netProfit, totalInvestment);
  const profitMargin = safeDivide(netProfit, estimatedSalePrice);
  const costPerSquareFoot = safeDivide(totalProjectCost, project.squareFeet || project.lotSize);
  const breakEvenSalePrice = totalInvestment;
  const loanToCost = safeDivide(loanAmount, totalProjectCost);
  const loanToValue = safeDivide(loanAmount, estimatedSalePrice || project.estimatedMarketValue);
  const cashOnCashReturn = safeDivide(netProfit, cashRequired);
  const conservativeOffer = Math.max(0, project.estimatedMarketValue * 0.7);
  const recommendedOfferLow = Math.max(0, project.estimatedMarketValue * 0.75);
  const recommendedOfferHigh = Math.max(recommendedOfferLow, project.estimatedMarketValue * 0.9);
  const maximumOffer = Math.max(recommendedOfferHigh, project.estimatedMarketValue * 0.95);
  const potentialEquityAtPurchase = Math.max(0, project.estimatedMarketValue - costs.purchasePrice);
  const potentialMargin = safeDivide(potentialEquityAtPurchase, project.estimatedMarketValue);

  return {
    totalInvestment,
    cashRequired,
    loanAmount,
    loanToCost,
    loanToValue,
    totalProjectCost,
    estimatedSalePrice,
    estimatedProfit,
    grossProfit,
    netProfit,
    returnOnInvestment,
    profitMargin,
    costPerSquareFoot,
    breakEvenSalePrice,
    holdingCost,
    interestCarry,
    cashOnCashReturn,
    conservativeOffer,
    recommendedOfferLow,
    recommendedOfferHigh,
    maximumOffer,
    potentialEquityAtPurchase,
    potentialMargin
  };
}

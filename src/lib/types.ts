export type ProjectType = "fix-flip" | "new-construction" | "tear-down";

export type ChecklistKey =
  | "survey"
  | "title"
  | "utilities"
  | "flood"
  | "wetlands"
  | "zoning"
  | "permits"
  | "insurance"
  | "quotes"
  | "environmental"
  | "hoa"
  | "exit";

export type AnalysisCosts = {
  purchasePrice: number;
  closingCosts: number;
  construction: number;
  repairs: number;
  demolition: number;
  architecture: number;
  engineering: number;
  permits: number;
  utilities: number;
  insurance: number;
  holdingCosts: number;
  taxes: number;
  interest: number;
  loanAmount: number;
  loanFees: number;
  points: number;
  contingency: number;
  sellingCosts: number;
  realEstateCommission: number;
  sellerAskingPrice: number;
};

export type FeasibilityProject = {
  address: string;
  propertyType: string;
  yearBuilt: number;
  squareFeet: number;
  lotSize: number;
  bedrooms: number;
  bathrooms: number;
  estimatedMarketValue: number;
  taxAssessment: number;
  lastSale: number;
  projectType: ProjectType;
  estimatedSalePrice: number;
  holdingMonths: number;
  interestRate: number;
  costs: AnalysisCosts;
  checklist: Record<ChecklistKey, boolean>;
};

export type FinancialMetrics = {
  totalInvestment: number;
  cashRequired: number;
  loanAmount: number;
  loanToCost: number;
  loanToValue: number;
  totalProjectCost: number;
  estimatedSalePrice: number;
  estimatedProfit: number;
  grossProfit: number;
  netProfit: number;
  returnOnInvestment: number;
  profitMargin: number;
  costPerSquareFoot: number;
  breakEvenSalePrice: number;
  holdingCost: number;
  interestCarry: number;
  cashOnCashReturn: number;
  conservativeOffer: number;
  recommendedOfferLow: number;
  recommendedOfferHigh: number;
  maximumOffer: number;
  potentialEquityAtPurchase: number;
  potentialMargin: number;
};

export type ScenarioInputs = {
  salePriceChange: number;
  constructionCostChange: number;
  holdingMonthsChange: number;
  interestRateChange: number;
};

export type ComparableSale = {
  address: string;
  distance: number;
  price: number;
  pricePerSquareFoot: number;
  soldDate: string;
  notes: string;
};

export type RiskItem = {
  title: string;
  level: "Monitor" | "Review" | "Verify";
  description: string;
  impact: string;
  mitigation: string;
};

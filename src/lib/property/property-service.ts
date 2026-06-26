import type { FeasibilityProject } from "@/lib/types";

export function createMockProperty(): FeasibilityProject {
  return {
    address: "196-198 Franklin Street, Norwich, CT 06360",
    propertyType: "Lot / Land",
    yearBuilt: 0,
    squareFeet: 0,
    lotSize: 2178,
    bedrooms: 0,
    bathrooms: 0,
    estimatedMarketValue: 14200,
    taxAssessment: 18800,
    lastSale: 0,
    projectType: "new-construction",
    estimatedSalePrice: 245000,
    holdingMonths: 8,
    interestRate: 0.12,
    costs: {
      purchasePrice: 10000,
      closingCosts: 1800,
      construction: 155000,
      repairs: 0,
      demolition: 4500,
      architecture: 8500,
      engineering: 3500,
      permits: 4500,
      utilities: 12000,
      insurance: 2200,
      holdingCosts: 6400,
      taxes: 1200,
      interest: 0,
      loanAmount: 125000,
      loanFees: 2500,
      points: 2500,
      contingency: 12000,
      sellingCosts: 3500,
      realEstateCommission: 14700,
      sellerAskingPrice: 15000
    },
    checklist: {
      survey: false,
      title: false,
      utilities: false,
      flood: false,
      wetlands: false,
      zoning: false,
      permits: false,
      insurance: false,
      quotes: false,
      environmental: false,
      hoa: false,
      exit: false
    }
  };
}

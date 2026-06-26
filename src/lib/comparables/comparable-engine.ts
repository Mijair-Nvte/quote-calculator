import type { ComparableSale } from "@/lib/types";

export const initialComparableSales: ComparableSale[] = [
  {
    address: "9 Washington St, Norwich, CT 06360",
    distance: 0.7,
    price: 19500,
    pricePerSquareFoot: 2.8,
    soldDate: "Active reference",
    notes: "Larger urban lot used as a low price-per-square-foot reference."
  },
  {
    address: "88 School St, Norwich, CT 06360",
    distance: 0.9,
    price: 29000,
    pricePerSquareFoot: 9.51,
    soldDate: "Active reference",
    notes: "Small urban lot with more area than the subject property."
  },
  {
    address: "22R Julian Terrace, Norwich, CT 06360",
    distance: 1.4,
    price: 20000,
    pricePerSquareFoot: 0,
    soldDate: "Mar 25, 2026",
    notes: "Recent land sale used as a range reference for limited lots."
  },
  {
    address: "97 School Street, Taftville, CT 06380",
    distance: 3.8,
    price: 4500,
    pricePerSquareFoot: 0,
    soldDate: "Apr 22, 2026",
    notes: "Low land sale illustrating discounts for non-conventional site conditions."
  }
];

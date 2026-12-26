/** In the order a product moves through them. */
export const productStages = ["In development", "Early access", "Available"] as const;

export type Product = {
  name: string;
  summary: string;
  status: (typeof productStages)[number];
};

/** Add an entry to list a product on the Products page. */
export const products: Product[] = [
  {
    name: "Our first product",
    summary:
      "Subscription software for small and medium businesses in the Philippines. We will share its name and details when it is ready to be used.",
    status: "In development",
  },
];

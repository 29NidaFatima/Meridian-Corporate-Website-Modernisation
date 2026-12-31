export const products = [
  { href: "/bulk-chemical/", label: "Bulk Chemical" },
  { href: "/speciality-chemical/", label: "Speciality Chemical" },
  {
    href: "/cleaning-and-disinfection-services/",
    label: "Cleaning & Disinfection Services",
  },
  { href: "/product-list/", label: "Product List" },
];
export const overview = "/product-and-services/";
export const pages = [
  { href: "/", label: "About Us" },
  { href: overview, label: "Product & Services" },
  { href: "/logistics-and-warehouse/", label: "Logistics & Warehouse" },
  { href: "/references/", label: "References" },
];
export function isActive(path: string, href: string) {
  return (
    path === href ||
    (href === overview && products.some((item) => item.href === path))
  );
}

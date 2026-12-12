import ProductPage, { productMetadata } from "../components/ProductPage";
export const metadata = productMetadata("payroll");
export default function Page() { return <ProductPage id="payroll" />; }

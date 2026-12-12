import ProductPage, { productMetadata } from "../components/ProductPage";
export const metadata = productMetadata("pos");
export default function Page() { return <ProductPage id="pos" />; }

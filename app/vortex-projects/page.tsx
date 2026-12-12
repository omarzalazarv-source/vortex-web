import ProductPage, { productMetadata } from "../components/ProductPage";
export const metadata = productMetadata("projects");
export default function Page() { return <ProductPage id="projects" />; }

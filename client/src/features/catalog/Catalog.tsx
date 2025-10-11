import type { Product } from "../../types/product"
import ProductList from "./ProductList"

type Props = {
    products: Product[],
}

const Catalog = ({ products }: Props) => {
    return (
        <ProductList products={products} />
    )
}

export default Catalog
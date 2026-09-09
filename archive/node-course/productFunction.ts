import {Product} from "./product";

type SortRule = "name" | "price" | "ID";

export function searchProducts(products: Product[], search: string): Product[] {
    const parsedSearch = search.endsWith('*') ? search.slice(0, search.length - 1) : search;

    return products.filter((product) => product.getName().includes(parsedSearch) || product.getDescription().includes(parsedSearch))
}

// TODO: investigate type errors
export function sortProduct(products: Product[], sortRule: SortRule): Product[] {

    const key = sortRule as SortRule;
    if (sortRule === "price") {
        return products.sort((a, b): number => a[key] - b[key])
    } else if (sortRule === "ID" || sortRule === "name") {
        return products.sort((a, b) => {
            const itemA = a[key].toLowerCase();
            const itemB = b[key].toLowerCase();

            if (itemA < itemB) {
                return -1;
            }
            if (itemA > itemB) {
                return 1;
            }

            return 0;
        })
    }
}
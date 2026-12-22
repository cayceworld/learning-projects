import {AbstractProduct} from "./abstractProduct";

type SortRule = "name" | "price" | "id";

export function searchProducts(products: AbstractProduct[], search: string): AbstractProduct[] {
    const parsedSearch = search.endsWith('*') ? search.slice(0, search.length - 1) : search;

    return products.filter((product) => product.getName().includes(parsedSearch) || product.getDescription().includes(parsedSearch))
}

export function sortProduct(products: AbstractProduct[], sortRule: SortRule): AbstractProduct[] {
    // if (products.length === 0 ) return []
    // if (!Object.keys(Product).includes(sortRule)) {
    //     throw new Error('sort rule is invalid')
    // }

    if (sortRule === "price") {
        return products.sort((a, b): number => a[sortRule] - b[sortRule])
    } else {
        return products.sort((a, b) => {
            const itemA = a[sortRule].toLowerCase();
            const itemB = b[sortRule].toLowerCase();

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

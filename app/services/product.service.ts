import { fetchAPI } from "../lib/api";
import { Products } from "../types";
import { getAuthHeaders } from "../lib/api";


export const getAllProducts = async (): Promise<Products[]> => {
    const response = await fetchAPI<Products[]>('/products');
    console.log("Products response:", response);
    return response;
}
export const getProductDetail = async (id: string): Promise<Products> => {
    return await fetchAPI<Products>(`/products/${id}`);
};


export const getProductById = async (id: string): Promise<Products> => {
    const response = await fetchAPI<Products>(`/products/${id}`);
    console.log("Product response:", response);
    return response;
}

export const createProduct = async (data: FormData): Promise<Products> => {
    return await fetchAPI<Products>("/products", {
        method: "POST",
        headers: {
            ...getAuthHeaders(),
        },
        body: data,
    });
};

export const updateProduct = async (
    id: string,
    data: FormData
): Promise<Products> => {
    return await fetchAPI<Products>(`/products/${id}`, {
        method: "PUT",
        headers: {
            ...getAuthHeaders(),
        },
        body: data,
    });
};

export const deleteProduct = async (id: string): Promise<void> => {
    return await fetchAPI<void>(`/products/${id}`, {
        method: "DELETE",
        headers: {
            ...getAuthHeaders(),
        },
    });
};
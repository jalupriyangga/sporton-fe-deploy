import { fetchAPI, getAuthHeaders } from "../lib/api";
import { Catergory } from "../types";

export const getAllCategories = async (): Promise<Catergory[]> => {
    const response = await fetchAPI<Catergory[]>('/categories');
    console.log("Categories response", response);
    return response;
}

export const createCategory = async (data: FormData): Promise<Catergory> => {
    return await fetchAPI<Catergory>("/categories", {
        method: "POST",
        headers: {
            ...getAuthHeaders(),
        },
        body: data,
    });
};

export const updateCategory = async (
    id: string,
    data: FormData
): Promise<Catergory> => {
    return await fetchAPI<Catergory>(`/categories/${id}`, {
        method: "PUT",
        headers: {
            ...getAuthHeaders(),
        },
        body: data,
    });
};

export const deleteCategory = async (id: string): Promise<void> => {
    return await fetchAPI<void>(`/categories/${id}`, {
        method: "DELETE",
        headers: {
            ...getAuthHeaders(),
        },
    });
};
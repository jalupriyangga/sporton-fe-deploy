import { fetchAPI, getAuthHeaders } from "../lib/api";
import { Bank } from "../types";

/**
 * SERVICE: Bank
 * File ini bertanggung jawab untuk mengatur komunikasi data antara Frontend 
 * dan API Backend yang berkaitan dengan informasi Bank (Bank Management).
 */

// Menutup semua data bank (biasanya digunakan untuk dropdown atau daftar bank saat checkout)
export const getAllBanks = async (): Promise<Bank[]> => {
  return await fetchAPI<Bank[]>("/banks");
};

// Menambahkan data bank baru ke sistem
export const createBank = async (data: Partial<Bank>): Promise<Bank> => {
  return await fetchAPI<Bank>("/banks", {
    method: "POST", // Menggunakan metode POST untuk membuat data baru
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(), // Mengambil token admin dari localStorage agar diizinkan oleh server
    },
    body: JSON.stringify(data), // Mengubah objek JavaScript menjadi teks JSON
  });
};

// Mengubah/Update data bank yang sudah ada berdasarkan ID nya
export const updateBank = async (
  id: string,
  data: Partial<Bank>
): Promise<Bank> => {
  return await fetchAPI<Bank>(`/banks/${id}`, {
    method: "PUT", // Menggunakan metode PUT untuk memperbarui data
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(), // Sama seperti create, butuh izin admin
    },
    body: JSON.stringify(data),
  });
};

// Menghapus data bank dari database berdasarkan ID
export const deleteBank = async (id: string): Promise<void> => {
  return await fetchAPI<void>(`/banks/${id}`, {
    method: "DELETE", // Menggunakan metode DELETE untuk menghapus
    headers: {
      ...getAuthHeaders(), // Hanya admin yang boleh menghapus data
    },
  });
};

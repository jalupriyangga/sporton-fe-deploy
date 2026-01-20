"use client";

import Button from "@/app/(landing)/components/ui/button";
import { FiPlus } from "react-icons/fi";
import ProductTable from "../../components/products/product-table";
import ProductModal from "../../components/products/product-modal";
import { useEffect, useState } from "react";
import { deleteProduct, getAllProducts } from "@/app/services/product.service";
import DeleteModal from "../../components/ui/delete-modal";
import { toast } from "react-toastify";
import { Products } from "@/app/types";

const ProductManagement = () => {
    // --- STATES ---
    // Mengontrol apakah modal tambah/edit produk sedang terbuka
    const [isModalOpen, setIsModalOpen] = useState(false);
    // Mengontrol apakah modal konfirmasi hapus sedang terbuka
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    // Menyimpan daftar produk yang diambil dari API
    const [products, setProducts] = useState<Products[]>([]);
    // Menyimpan data produk yang sedang dipilih untuk diedit
    const [selectedProduct, setSelectedProduct] = useState<Products | null>(null);
    // Menyimpan ID produk yang akan dikonfirmasi untuk dihapus
    const [productToDelete, setProductToDelete] = useState<string>("");
    // Status loading saat sedang memproses data
    const [isLoading, setIsLoading] = useState(false);

    // --- FUNCTIONS ---
    // Fungsi untuk mengambil semua data produk dari backend
    const fetchProducts = async () => {
        setIsLoading(true);
        try {
            const data = await getAllProducts();
            setProducts(data);
        } catch (error) {
            console.error("Failed to fetch products", error);
        } finally {
            setIsLoading(false);
        }
    };

    // Fungsi yang dipicu saat tombol 'Edit' di tabel diklik
    const handleEdit = (product: Products) => {
        console.log(product);
        setSelectedProduct(product); // Pasang data produk ke state agar modal tahu apa yang diedit
        setIsModalOpen(true);        // Buka modal
    };

    // Fungsi yang dipicu saat tombol 'Delete' di tabel diklik
    const handleDelete = (id: string) => {
        setProductToDelete(id);      // Simpan ID yang ingin dihapus
        setIsDeleteModalOpen(true);  // Buka modal konfirmasi
    };

    // Fungsi final untuk mengeksekusi penghapusan setelah konfirmasi 'Yes'
    const handleDeleteConfirm = async () => {
        if (!productToDelete) return;
        try {
            await deleteProduct(productToDelete);
            toast.success("Product deleted sucessfully");
            fetchProducts();             // Refresh daftar produk setelah berhasil dihapus
            setIsDeleteModalOpen(false); // Tutup modal
            setProductToDelete("");      // Reset ID
        } catch (error) {
            console.error("Failed to delete product", error);
            toast.error("Failed to delete product");
        }
    };

    // Fungsi untuk menutup modal tambah/edit dan mereset pilihan produk
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    // Lifecycle: Jalankan fetchProducts satu kali saat halaman pertama kali dibuka
    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            {/* Header Section: Judul dan Tombol Tambah Produk */}
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="font-bold text-2xl">Product Management</h1>
                    <p className="opacity-50">Manage your inventory, prices and stock.</p>
                </div>
                <Button className="rounded-lg" onClick={() => setIsModalOpen(true)}>
                    <FiPlus size={24} />
                    Add Product
                </Button>
            </div>

            {/* Komponen Tabel untuk menampilkan daftar produk */}
            <ProductTable
                products={products}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Modal Form: Digunakan untuk Tambah Baru maupun Edit Produk */}
            <ProductModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSuccess={fetchProducts} // Panggil fetchProducts jika berhasil simpan/update
                product={selectedProduct} // Jika ada isinya = Mode Edit, Jika null = Mode Tambah Baru
            />

            {/* Modal Konfirmasi: Muncul sebelum benar-benar menghapus data */}
            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setIsDeleteModalOpen(false);
                    setProductToDelete("");
                }}
                onConfirm={handleDeleteConfirm}
            />
        </div>
    );
};

export default ProductManagement;

"use client";

import Button from "@/app/(landing)/components/ui/button";
import Modal from "../ui/modal";
import ImageUploadPreview from "../ui/image-upload-preview";
import { useEffect, useState } from "react";
import { Catergory, Products } from "@/app/types";
import { getAllCategories } from "@/app/services/category.service";
import { createProduct, updateProduct } from "@/app/services/product.service";
import { toast } from "react-toastify";
import { getImageUrl } from "@/app/lib/api";

type TProductModalProps = {
    isOpen: boolean;
    onClose: () => void;
    product?: Products | null; // Data produk jika sedang dalam mode edit
    onSuccess?: () => void;   // Callback setelah berhasil simpan data
};

// Struktur data untuk form produk
type ProductFormData = {
    name: string;
    price: number;
    stock: number;
    categoryId: string;
    description: string;
};

const ProductModal = ({
    product,
    onSuccess,
    isOpen,
    onClose,
}: TProductModalProps) => {
    // --- STATES ---
    const [imageFile, setImageFile] = useState<File | null>(null);       // File asli untuk diupload
    const [imagePreview, setImagePreview] = useState<string | null>(null); // Link URL untuk tampil di UI
    const [isLoading, setIsLoading] = useState(false);
    const [categories, setCategories] = useState<Catergory[]>([]);       // Daftar kategori dari API

    // State untuk menampung seluruh input teks/angka
    const [formData, setFormData] = useState<ProductFormData>({
        name: "",
        description: "",
        categoryId: "",
        price: 0,
        stock: 0,
    });

    // Cek apakah modal ini untuk Edit atau Tambah Baru
    const isEditMode = !!product;

    // --- LOGIC FUNCTIONS ---
    // Mengambil daftar kategori agar bisa dipilih di dropdown
    const fetchCategories = async () => {
        try {
            const data = await getAllCategories();
            setCategories(data);
        } catch (error) {
            console.error("Failed to fetch categories : ", error);
        }
    };

    // Handler universal untuk semua input teks, angka, dan select
    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
    ) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    // Handler saat tombol 'Submit' diklik
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // Karena ada upload gambar, kita wajib menggunakan FormData
            const data = new FormData();
            data.append("name", formData.name);
            data.append("price", formData.price.toString());
            data.append("stock", formData.stock.toString());
            data.append("categoryId", formData.categoryId);
            data.append("description", formData.description);

            // Hanya kirim gambar jika user memilih file baru
            if (imageFile) {
                data.append("image", imageFile);
            }

            // Jalankan fungsi API sesuai mode
            if (isEditMode) {
                await updateProduct(product._id, data);
            } else {
                await createProduct(data);
            }

            // Reset Form setelah berhasil
            setFormData({
                name: "",
                description: "",
                categoryId: "",
                price: 0,
                stock: 0,
            });
            setImageFile(null);
            setImagePreview(null);

            toast.success(
                isEditMode
                    ? "Product updated successfully!"
                    : "Product added successfully!",
            );

            onSuccess?.(); // Beri tahu komponen induk agar refresh tabel
            onClose();     // Tutup modal
        } catch (error) {
            console.error(
                product ? "Failed to update product" : "Failed to create product",
                error,
            );
            toast.error(
                product ? "Failed to update product" : "Failed to create product",
            );
        }
    };

    // --- LIFECYCLE / EFFECTS ---
    // Effect untuk mengisi data form (jika Edit) atau mereset (jika Tambah) setiap modal dibuka
    useEffect(() => {
        if (isEditMode && isOpen) {
            // Mode Edit: Pasang data produk yang sudah ada ke FORM
            setFormData({
                name: product.name,
                description: product.description,
                categoryId: product.category._id,
                price: product.price,
                stock: product.stock,
            });
            setImagePreview(product.imageUrl ? getImageUrl(product.imageUrl) : null);
        } else if (isOpen) {
            // Mode Tambah: Pastikan form dalam keadaan bersih/kosong
            setFormData({
                name: "",
                description: "",
                categoryId: "",
                price: 0,
                stock: 0,
            });
            setImageFile(null);
            setImagePreview(null);
        }
    }, [isOpen, product]);

    // Ambil daftar kategori sekali saja saat komponen dimuat
    useEffect(() => {
        fetchCategories();
    }, []);

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={isEditMode ? "Edit Product" : "Add New Product"}
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex gap-7">
                    {/* Bagian Kiri: Upload Gambar */}
                    <div className="min-w-50">
                        <ImageUploadPreview
                            label="Product Image"
                            value={imagePreview}
                            onChange={(file) => {
                                setImageFile(file); // Simpan file untuk dikirim ke server
                                setImagePreview(URL.createObjectURL(file)); // Buat preview sementara di browser
                            }}
                        />
                    </div>

                    {/* Bagian Kanan: Input Detail Produk */}
                    <div className="flex flex-col gap-4 w-full">
                        <div className="input-group-admin">
                            <label htmlFor="productName">Product Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="e. g. Running Shoes"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="input-group-admin">
                                <label htmlFor="productPrice">Price (IDR)</label>
                                <input
                                    type="number"
                                    id="price"
                                    name="price"
                                    placeholder="e. g. 500000"
                                    min={0}
                                    value={formData.price}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-group-admin">
                                <label htmlFor="stock">Stock</label>
                                <input
                                    type="number"
                                    id="stock"
                                    name="stock"
                                    placeholder="e. g. 100"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    min={0}
                                />
                            </div>
                        </div>
                        {/* Dropdown Kategori */}
                        <div className="input-group-admin">
                            <label htmlFor="categoryId">Category</label>
                            <select
                                name="categoryId"
                                id="categoryId"
                                value={formData.categoryId}
                                onChange={handleChange}
                            >
                                <option value="" disabled>
                                    Select Category
                                </option>
                                {categories.map((category) => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Input Deskripsi (Textarea) */}
                <div className="input-group-admin">
                    <label htmlFor="description">Description</label>
                    <textarea
                        name="description"
                        id="description"
                        rows={7}
                        placeholder="Product Details..."
                        value={formData.description}
                        onChange={handleChange}
                    ></textarea>
                </div>

                {/* Tombol Aksi */}
                <Button className="ml-auto mt-3 rounded-lg">
                    {isEditMode ? "Update Product" : "Create Product "}
                </Button>
            </form>
        </Modal>
    );
};

export default ProductModal;

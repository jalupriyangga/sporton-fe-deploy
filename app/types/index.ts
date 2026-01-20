export interface LoginCredentials {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
    };
}
export interface Catergory {
    _id: string;
    name: string;
    description: string;
    imageUrl: string;
    createdAt: string;
    updatedAt: string;
}

export interface Products {
    _id: string,
    name: string,
    description: string,
    category: Catergory,
    stock: number,
    price: number,
    imageUrl: string,
    createdAt: string,
    updatedAt: string,
}

export interface Bank {
    _id: string;
    bankName: string;
    accountName: string;
    accountNumber: string;
    createdAt: string;
    updatedAt: string;
}

export interface Transaction {
    _id: string;
    paymentProof: string;
    status: "pending" | "paid" | "rejected";
    purchasedItems: {
        productId: Products;
        qty: number;
    }[];
    totalPayment: string;
    customerName: string;
    customerContact: number | null;
    customerAddress: string;
    createdAt: string;
    updatedAt: string;
}
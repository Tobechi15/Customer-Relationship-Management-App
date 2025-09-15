"use client";
import { useState } from "react";
import {
    EllipsisHorizontalIcon,
    ListBulletIcon,
    Squares2X2Icon,
} from "@heroicons/react/24/solid";
import {
    ScanQrCode,
} from "lucide-react";
import ProductDetailModal from "../dashboard/component/productModal";

export default function Inventory() {
    const [view, setView] = useState<"list" | "grid">("list");

    const contacts = [
        { name: "John Wallet", address: "0xabc...123", status: "Active" },
        { name: "Jane Trader", address: "0xdef...456", status: "Inactive" },
        { name: "Sam Arbitrage", address: "0xghi...789", status: "Active" },
        { name: "Doe Arbitrage", address: "0xghi...999", status: "Active" },
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);

    const handleOpenModal = (product: any) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    return (
        <>
            {/* Header */}
            <div className="flex justify-between items-center rounded-md gap-3">
                <div className="flex items-center gap-2 min-w-xs">
                    <span className="text-2xl font-semibold">Product</span>
                    <span className="text-sm  ">
                        1078 <span className="text-[#7e8d95]">Total product</span>
                    </span>
                </div>

                <div className="flex flex-1 px-2 items-center gap-3 border-r border-r-[#18262f]">
                    <div className="flex flex-1 gap-2 bg-[#101318] p-1 rounded-lg border border-[#18262f]">
                        <input
                            className="bg-[#101318] border-r border-r-[#18262f] w-full"
                            type="search"
                            placeholder="search"
                        />
                        <a href="" className="flex gap-1">
                            <ScanQrCode className="h-5 w-5" /> scan
                        </a>
                    </div>

                    {/* Toggle */}
                    <div className="flex p-1 bg-[#18262f] font-light rounded-lg text-[#7e8d95]">
                        <button
                            onClick={() => setView("list")}
                            className={`p-1 ${view === "list"
                                ? "text-[#01df72]"
                                : "hover:text-white"
                                }`}
                        >
                            <ListBulletIcon className="h-5 w-5" />
                        </button>
                        <button
                            onClick={() => setView("grid")}
                            className={`p-1 ${view === "grid"
                                ? "text-[#01df72]"
                                : "hover:text-white"
                                }`}
                        >
                            <Squares2X2Icon className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button className="px-1 py-1 bg-[#18262f] font-light rounded-lg text-[#7e8d95] hover:text-white">
                        <EllipsisHorizontalIcon className="h-7 w-7" />
                    </button>
                    <button className="px-4 py-1 bg-[#01df72] font-light text-black border border-[#01df72] rounded-lg hover:bg-[#18262f] hover:text-white">
                        Add Product
                    </button>
                </div>
            </div>

            {/* Layout */}
            <div className="md:flex flex-1 mt-8 gap-6">
                {/* Sidebar Filters (kept as-is) */}
                <div className="mb-8 max-w-xs rounded-xl shadow-md bg-[#18262f] border border-slate-300 dark:border-slate-800 hover:shadow-lg transition-shadow">
                    {/* Filters ... */}
                    {/* Product Status */}
                    <div className="p-2">
                        <div className="p-2">
                            <h3 className="text-sm text-[#7e8d95]">Product Status</h3>
                        </div>
                        <div className="grid grid-cols-2">
                            {["all", "active", "inactive", "archived"].map((label, i) => (
                                <label
                                    key={i}
                                    htmlFor={`status-${i}`}
                                    className="cursor-pointer p-2"
                                >
                                    <input
                                        type="radio"
                                        id={`status-${i}`}
                                        name="status"
                                        className="sr-only peer"
                                    />
                                    <div className="flex justify-between py-2 rounded-lg px-4 border border-[#7e8d95] peer-checked:border-[#01df72] group peer-checked:group">
                                        <span>{label}</span>
                                        <span className="text-xs rounded-lg p-1 group-[.peer:checked+&]:text-[#01df72] group-[.peer:checked+&]:bg-[#26433f]">
                                            10k
                                        </span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Product Type */}
                    <div className="p-2">
                        <div className="p-2">
                            <h3 className="text-sm text-[#7e8d95]">Product Type</h3>
                        </div>
                        <div className="grid grid-cols-2">
                            {["physical", "digital"].map((label, i) => (
                                <label
                                    key={i}
                                    htmlFor={`product-${i}`}
                                    className="cursor-pointer p-2"
                                >
                                    <input
                                        type="radio"
                                        id={`product-${i}`}
                                        name="product"
                                        className="sr-only peer"
                                    />
                                    <span className="flex justify-between py-2 rounded-lg px-4 border border-[#7e8d95] peer-checked:border-[#01df72]">
                                        <span>{label}</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Sort By */}
                    <div className="p-2">
                        <div className="p-2">
                            <h3 className="text-sm text-[#7e8d95]">Sort By</h3>
                        </div>
                        <select className="w-full p-2 rounded-lg bg-[#1f2d38] border border-[#7e8d95] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#01df72]">
                            <option value="latest">Latest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="stock">Stock Quantity</option>
                        </select>
                    </div>

                    {/* Stock Alert */}
                    <div className="p-2">
                        <div className="p-2">
                            <h3 className="text-sm text-[#7e8d95]">Stock Alert</h3>
                        </div>
                        <select className="w-full p-2 rounded-lg bg-[#1f2d38] border border-[#7e8d95] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#01df72]">
                            <option value="all">All</option>
                            <option value="low-stock">Low Stock</option>
                            <option value="out-of-stock">Out of Stock</option>
                        </select>
                    </div>

                    {/* Category */}
                    <div className="p-2">
                        <div className="p-2">
                            <h3 className="text-sm text-[#7e8d95]">Category</h3>
                        </div>
                        <select className="w-full p-2 rounded-lg bg-[#1f2d38] border border-[#7e8d95] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#01df72]">
                            <option value="all">All Categories</option>
                            <option value="electronics">Electronics</option>
                            <option value="fashion">Fashion</option>
                            <option value="home">Home & Living</option>
                        </select>
                    </div>

                    {/* Price Range */}
                    <div className="p-2">
                        <div className="p-2">
                            <h3 className="text-sm text-[#7e8d95]">Price Range</h3>
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="number"
                                placeholder="Min"
                                className="w-1/2 p-2 rounded-lg bg-[#1f2d38] border border-[#7e8d95] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#01df72]"
                            />
                            <input
                                type="number"
                                placeholder="Max"
                                className="w-1/2 p-2 rounded-lg bg-[#1f2d38] border border-[#7e8d95] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#01df72]"
                            />
                        </div>
                    </div>
                    <div className="p-2">
                        <button className="px-4 w-full py-1 bg-[#01df72] font-light text-black border border-[#01df72] rounded-lg hover:bg-[#18262f] hover:text-white">Reset Filter</button>
                    </div>

                </div>

                {/* Main Content */}
                <div className="flex-1 mb-8 rounded-xl min-w-3xs hover:shadow-lg transition-shadow">
                    {view === "list" ? (
                        <ul className="flex flex-col gap-2">
                            {contacts.map((c, i) => (
                                <li
                                    onClick={() => handleOpenModal(c)}
                                    key={i}
                                    className="flex bg-[#18262f] justify-between items-center rounded-lg"
                                >
                                    <div className="flex flex-1 items-center gap-2">
                                        <span>
                                            <img
                                                className="rounded-lg"
                                                src="https://placehold.co/70x70?text=A"
                                                alt=""
                                            />
                                        </span>
                                        <div>
                                            <p className="text-sm font-medium">
                                                {c.name}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                {c.address}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-1 justify-end gap-16 border-l border-l-[#7e8d95]">
                                        <div>
                                            <p className="text-sm font-medium">
                                                {c.name}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                {c.address}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">
                                                {c.name}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                {c.address}
                                            </p>
                                        </div>
                                        <div className="px-2">
                                            <button className="px-1 py-1 border border-[#7e8d95] font-light rounded-lg text-[#7e8d95] hover:text-white">
                                                <EllipsisHorizontalIcon className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>
                                </li>

                            ))}
                            {/* Modal (rendered once, outside the loop) */}
                            {isModalOpen && (
                                <ProductDetailModal onClose={handleCloseModal} product={selectedProduct} />
                            )}
                        </ul>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {contacts.map((c, i) => (
                                <div
                                    key={i}
                                    className="bg-[#18262f] rounded-lg p-4 flex flex-col"
                                >
                                    <img
                                        className="rounded-lg mb-2"
                                        src="https://placehold.co/120x120?text=A"
                                        alt=""
                                    />
                                    <p className="text-sm font-medium">
                                        {c.name}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        {c.address}
                                    </p>
                                    <p className="text-xs text-[#01df72] mt-1">
                                        {c.status}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

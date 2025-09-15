"use client";
import { SunIcon, MoonIcon, ClockIcon } from "@heroicons/react/24/outline";
import { BellAlertIcon, BellIcon, Cog6ToothIcon, FolderIcon, PresentationChartBarIcon } from "@heroicons/react/24/solid";
import { ClipboardDocumentIcon, ClipboardDocumentListIcon } from "@heroicons/react/24/solid";
import { Calendar, DollarSign, ShoppingCart, Wallet } from "lucide-react";

export default function Header({
    activeTab,
    setActiveTab,
}: {
    activeTab: "Dashboard" | "Inventory" | "Sales" | "Order" | "Report" | "Document";
    setActiveTab: (tab: "Dashboard" | "Inventory" | "Sales" | "Order" | "Report" | "Document") => void;
}
) {
    return (
        <div className="flex justify-between items-center p-4 bg-[#0c171a]">
            <h1 className="text-lg font-bold">CrmTracker</h1>
            <div className="flex gap-2">
                {/* Navigation Tabs */}
                {["Dashboard", "Inventory", "Sales", "Order", "Report", "Document"].map((tab) => {
                    const icon = tab === "Dashboard"
                        ? <ClockIcon className={`h-5 w-5 ${activeTab === tab ? "text-[#01df72]" : "hover:border-slate-600"
                            }`} />
                        : tab === "Inventory"
                            ? <Calendar className={`h-5 w-5 ${activeTab === tab ? "text-[#01df72]" : "hover:border-slate-600"
                                }`} />
                            : tab === "Sales"
                                ? <ShoppingCart className={`h-5 w-5 ${activeTab === tab ? "text-[#01df72]" : "hover:border-slate-600"
                                    }`} />
                                : tab === "Order" ?
                                    <ClipboardDocumentListIcon className={`h-5 w-5 ${activeTab === tab ? "text-[#01df72]" : "hover:border-slate-600"
                                        }`} />
                                    : tab === "Report" ? <PresentationChartBarIcon className={`h-5 w-5 ${activeTab === tab ? "text-[#01df72]" : "hover:border-slate-600"
                                        }`} />
                                        : <FolderIcon className={`h-5 w-5 ${activeTab === tab ? "text-[#01df72]" : "hover:border-slate-600"}`} />

                    const label = tab.charAt(0).toUpperCase() + tab.slice(1);
                    return (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`flex border text-[#7e8d95] gap-1 py-1 px-2 items-center border-slate-600 rounded-full ${activeTab === tab ? "bg-[#18262f] text-white" : "hover:border-slate-600"
                                }`}
                        >
                            {icon}
                            {label}
                        </button>
                    );
                })}
            </div>
            <div className="flex gap-2 items-center">
                <a href="" className="p-2 bg-[#18262f] rounded-lg"><Cog6ToothIcon className="h-5 w-5 " /></a>
                <a href="" className="p-2 bg-[#18262f] rounded-lg"><BellIcon className="h-5 w-5 " /></a>
                <a href="" className="mx-4"><img className="rounded-full" src="https://placehold.co/30x30?text=A" alt="" /></a>
            </div>
        </div>
    );
}

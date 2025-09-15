"use client";
import { useEffect, useState } from "react";
import Sidebar from "./sidebar";
import Header from "./navbar";
import Overview from "../overview";
import Inventory from "../inventory";
import Sales from "../sales";

export default function DashboardLayout({ onLogout }: { onLogout: () => void }) {
    const [activeTab, setActiveTab] = useState<"Dashboard" | "Inventory" | "Sales" | "Order" | "Report" | "Document">("Dashboard");
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [refreshToggle, setRefreshToggle] = useState(false);

    // Refresh on visibility change
    useEffect(() => {
        const onVisible = () => {
            if (document.visibilityState === "visible") setRefreshToggle((prev) => !prev);
        };
        document.addEventListener("visibilitychange", onVisible);
        return () => document.removeEventListener("visibilitychange", onVisible);
    }, []);

    return (
        <div className="dark">
            <div className="flex min-h-screen bg-white dark:bg-[#0d1117]">
                {/* <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLogout={onLogout}
        /> */}
                <div className={`flex-1`}>
                    <Header
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                    />
                    <main className="px-6 py-1 bg-[#0c171a]">
                        {activeTab === "Dashboard" ? (
                            <Overview />
                        ) : activeTab === "Inventory" ? (
                            <Inventory />
                        ) : activeTab === "Sales" ? (
                            <Sales />
                        ) : <Overview />
                        }
                    </main>
                </div>
            </div>
        </div>
    );
}

"use client";
import {
  HomeIcon,
  ClockIcon,
  ArrowsUpDownIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  ArrowRightEndOnRectangleIcon,
  DocumentMagnifyingGlassIcon,
  BoltIcon,
  CpuChipIcon,
} from "@heroicons/react/24/solid";
import { Cpu } from "lucide-react";

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  activeTab,
  setActiveTab,
  onLogout,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
  activeTab: "home" | "pending" | "history" | "logs";
  setActiveTab: (tab: "home" | "pending" | "history" | "logs") => void;
  onLogout: () => void;
}) {
  return (
    <>
      {/* Mobile Toggle */}
      <button
        className={`fixed top-16 z-40 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-md p-2 shadow ${sidebarOpen ? "translate-x-62 md:translate-x-52" : "-translate-x-2 md:translate-x-18"}`}
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? (
          <ChevronDoubleLeftIcon className="h-4 w-4" />
        ) : (
          <ChevronDoubleRightIcon className="h-4 w-4" />
        )}
      </button>

      {/* Sidebar Panel */}
      <aside className={`${sidebarOpen ? "md:w-54" : "md:w-20"} fixed top-0 left-0 h-full z-40 bg-white dark:bg-[#161b22] border border-slate-300 dark:border-slate-800 hover:shadow-lg transition-shadow border-r border-slate-300 dark:border-slate-700 p-2 transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0 w-64" : "-translate-x-full"} md:translate-x-0`}>
        <div className="flex flex-col justify-between h-full">
          {/* Header */}
          <div className={`${sidebarOpen ? "" : "mx-auto"}`}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`flex items-center gap-3 p-2 rounded-lg ${sidebarOpen ? "w-full" : "mx-auto"} mb-6`}
            >
              {/* <SniperBotLogo /> */}
              <Cpu className="h-10 w-10"/>
              {sidebarOpen && <span className="font-bold text-xl">Sniper Bot</span>}
            </button>

            {/* Navigation Tabs */}
            {["home", "pending", "history", "logs"].map((tab) => {
              const icon = tab === "home"
                ? <HomeIcon className="h-6 w-6" />
                : tab === "pending"
                  ? <ClockIcon className="h-6 w-6" />
                  : tab === "history"
                    ? <ArrowsUpDownIcon className="h-6 w-6" />
                    : <DocumentMagnifyingGlassIcon className="h-6 w-6" />;
              const label = tab.charAt(0).toUpperCase() + tab.slice(1);
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`flex items-center gap-3  px-4 py-2 rounded-lg mb-2 ${sidebarOpen ? "w-full" : ""} ${activeTab === tab ? "bg-blue-100 dark:bg-blue-600 text-blue-600 dark:text-white" : "hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                >
                  {icon}
                  {sidebarOpen && label}
                </button>
              );
            })}
          </div>


          {/* Logout */}
          <div className="py-2 mx-[-8px] border-t border-slate-300 dark:border-slate-700">
            <button
              onClick={onLogout}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-red-600 hover:bg-red-100 dark:hover:bg-red-800 dark:hover:text-white ${sidebarOpen ? "w-full" : "mx-auto"}`}
            >
              <ArrowRightEndOnRectangleIcon className="w-6" /> {sidebarOpen && "Logout"}
            </button>
          </div>

        </div>
      </aside>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-30 md:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}

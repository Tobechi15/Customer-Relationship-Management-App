import StatCard from "./component/statCard";
import {
    ListFilterIcon,
    CircleDollarSignIcon,
    ArrowUpDownIcon,
    Repeat2Icon,
    ListFilter,
} from "lucide-react";

export default function Overview() {
    const contacts = [
        { name: "John Wallet", address: "0xabc...123", status: "Active" },
        { name: "Jane Trader", address: "0xdef...456", status: "Inactive" },
        { name: "Sam Arbitrage", address: "0xghi...789", status: "Active" },
    ];
    return (
        <>
            <div className="flex justify-between items-center rounded-md">
                <span className="text-2xl font-semibold">DashBoard</span>

                <div className="flex gap-4">
                    <button className="px-6 py-1 bg-[#18262f] font-light text-[#01df72] border border-[#01df72] rounded-lg hover:text-white">contact help</button>
                    <button className="px-6 py-1 bg-[#01df72] font-light text-black border border-[#01df72] rounded-lg hover:bg-[#18262f] hover:text-white">Quick Action</button>
                </div>
            </div>

            <div className="md:flex flex-1 mt-8  gap-6">
                {/* Chart */}
                <div className="flex-1 mb-8 rounded-xl shadow-md bg-[#18262f] border border-slate-300 dark:border-slate-800 hover:shadow-lg transition-shadow">
                    <div className="p-4 border-b border-slate-300 dark:border-slate-700">
                        <h3 className="text-md font-semibold">Stock level</h3>
                    </div>
                    <div className="p-4"></div>
                </div>


                {/* Contacts */}
                <div className="mb-8 rounded-xl min-w-md shadow-md bg-[#18262f] border border-slate-300 dark:border-slate-800 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between p-4 border-b border-slate-300 dark:border-slate-700 ">
                        <h3 className="text-md font-semibold">Best Selling Product</h3>
                        <a href="" className="text-[#01df72]">View More</a>
                    </div>
                    <div className="p-4">
                        <ul className="flex flex-col divide-y divide-slate-300 dark:divide-slate-700 gap-1">
                            {contacts.map((c, i) => (
                                <li key={i} className="flex bg-[#1c2e38] justify-between items-center rounded-lg">
                                    <div className="flex flex-1 items-center gap-2">
                                        <span><img className="rounded-lg" src="https://placehold.co/50x50?text=A" alt="" /></span>
                                        <div>
                                            <p className="text-sm font-medium">{c.name}</p>
                                            <div className="flex gap-3">
                                                <p className="text-xs text-slate-400">{c.address}</p>
                                                <span className={`text-xs px-1 rounded-sm bg-blue-500 `}>
                                                    {c.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="md:flex gap-3">
                <StatCard title="Total Transaction" icon={<ListFilter />} value={`{}`} />
                <StatCard title="Total Profit" icon={<CircleDollarSignIcon />} value={`{} BNB`} />
                <StatCard title="24 Hrs Transactions" icon={<Repeat2Icon />} value={`{}`} />
                <StatCard title="24 Hrs Profit" icon={<ArrowUpDownIcon />} value={`{} BNB`} />
            </div>

            <div className="md:flex flex-1 mt-8  gap-6">
                {/* Chart */}
                <div className="flex-1 mb-8 rounded-xl shadow-md bg-[#18262f] border border-slate-300 dark:border-slate-800 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between p-4 border-b border-slate-300 dark:border-slate-700 ">
                        <h3 className="text-md font-semibold">Active Work Orders</h3>
                        <a href="" className="text-[#01df72]">View More</a>
                    </div>
                    <div className="p-4"></div>
                </div>


                {/* Contacts */}
                <div className="flex-1 mb-8 rounded-xl min-w-3xs shadow-md bg-[#18262f] border border-slate-300 dark:border-slate-800 hover:shadow-lg transition-shadow">
                    <div className="p-4 border-b border-slate-300 dark:border-slate-700">
                        <h3 className="text-lg font-semibold">Best Selling Product</h3>
                    </div>
                    <div className="p-4">
                        <ul className="divide-y divide-slate-300 dark:divide-slate-700">
                            {contacts.map((c, i) => (
                                <li key={i} className="py-2 flex justify-between items-center">
                                    <div>
                                        <p className="text-sm font-medium">{c.name}</p>
                                        <p className="text-xs text-slate-400">{c.address}</p>
                                    </div>
                                    <span className={`text-xs px-2 py-1 rounded-full ${c.status === "Active" ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"}`}>
                                        {c.status}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}

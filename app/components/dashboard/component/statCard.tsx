import { ReactElement } from "react";

export default function StatCard({
  title,
  icon,
  value,
}: {
  title: string;
  icon: ReactElement;
  value: string;
}) {
  return (
    <div className="flex flex-col justify-between flex-1 p-5 mb-4 rounded-xl shadow-md bg-[#18262f] border border-slate-300 dark:border-slate-800 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-slate-500 dark:text-slate-400 tracking-wide uppercase">
          {title}
        </div>
        <div className="text-slate-500 dark:text-slate-300">{icon}</div>
      </div>
      <div className="mt-4 text-2xl font-semibold text-slate-800 dark:text-white">
        {value}
      </div>
    </div>
  );
}

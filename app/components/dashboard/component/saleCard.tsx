import { EllipsisHorizontalIcon } from "@heroicons/react/24/outline";

interface OrderCardProps {
  orderId: string;
  productName: string;
  variant: string;
  quantity: number;
  price: number;
  status: string;
  address: string;
  customer: string;
  source: string;
  date: string;
}

export default function OrderCard({
  orderId,
  productName,
  variant,
  quantity,
  price,
  status,
  address,
  customer,
  source,
  date,
}: OrderCardProps) {
  return (
    <div className="bg-[#18262f] rounded-lg p-4 flex flex-col gap-4 text-white">
      {/* Header Row */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <p className="text-sm font-medium">
            <span className="text-slate-400">{orderId}</span>{" "}
            <span className="ml-2">
              {productName} / {variant} ×{quantity}
            </span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-medium">${price.toFixed(2)}</span>
          <span className="bg-green-600 text-xs px-2 py-0.5 rounded-lg">
            {status}
          </span>
          <button className="px-1 py-1 border border-[#7e8d95] font-light rounded-lg text-[#7e8d95] hover:text-white">
            <EllipsisHorizontalIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Address / Customer / Source */}
      <div className="flex gap-6 text-xs text-slate-400">
        <span>{address}</span>
        <span>{customer}</span>
        <span>{source}</span>
      </div>

      {/* Progress */}
      <div className="bg-[#2e414d] rounded-lg p-3">
        <p className="text-xs text-slate-300 mb-2">
          Product in packaging{" "}
          <span className="text-slate-400">{date}</span>
        </p>

        <div className="flex items-center justify-between relative">
          {/* Progress Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#0f1a20] -translate-y-1/2"></div>
          <div className="absolute top-1/2 left-0 w-1/2 h-0.5 bg-blue-500 -translate-y-1/2"></div>

          {/* Steps */}
          <div className="relative z-10 flex justify-between w-full">
            <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
              📦
            </div>
            <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
              📦
            </div>
            <div className="bg-[#0f1a20] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
              🚚
            </div>
            <div className="bg-[#0f1a20] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
              🏠
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

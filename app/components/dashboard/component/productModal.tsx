import { XMarkIcon } from "@heroicons/react/24/outline";

export default function ProductDetailModal({
  onClose,
  product,
}: {
  onClose: () => void;
  product: any; // replace `any` with your product type/interface
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-[#0f1a20] text-white mx-4 rounded-2xl w-2/3 max-h-[90vh] overflow-y-auto shadow-xl p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold">Ocean / M</h2>
            <p className="text-xs text-slate-400">
              SKU: ADDIS-GRN-22 • Men Shirt • Stocked Product
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-green-600 px-3 py-1 rounded-lg text-xs">Active</span>
            <button className="px-3 py-1 border border-slate-600 rounded-lg text-xs hover:bg-slate-800">
              Edit
            </button>
            <button className="px-3 py-1 border border-slate-600 rounded-lg text-xs hover:bg-slate-800">
              Clone
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-800 rounded-lg"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-slate-700 mb-6">
          <button className="text-green-400 border-b-2 border-green-400 pb-2 text-sm">
            General Information
          </button>
          <button className="text-slate-400 pb-2 text-sm hover:text-white">
            History
          </button>
          <button className="text-slate-400 pb-2 text-sm hover:text-white">
            Notes
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left Side */}
          <div className="col-span-2 space-y-6">
            {/* Product Image */}
            <div className="bg-[#18262f] rounded-xl p-6 flex justify-center">
              <img
                src="https://placehold.co/300x300"
                alt="Product"
                className="rounded-lg"
              />
            </div>

            {/* Basic Info */}
            <div className="bg-[#18262f] rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm">Basic Information</h3>
              <div className="grid grid-cols-2 text-xs text-slate-400 gap-y-2">
                <p>
                  Total in Stock: <span className="text-white">Stocked Product</span>
                </p>
                <p>
                  Category: <span className="text-white">T-Shirt</span>
                </p>
                <p>
                  SKU: <span className="text-white">ST1113112232</span>
                </p>
                <p>
                  Unit: <span className="text-white">Each</span>
                </p>
                <p>
                  Created By: <span className="text-white">John Doe</span>
                </p>
                <p>
                  Description:{" "}
                  <span className="text-white">Brand New Include Box (BNIB)</span>
                </p>
              </div>
            </div>

            {/* Measurement */}
            <div className="bg-[#18262f] rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm">Measurement</h3>
              <div className="grid grid-cols-3 text-xs text-slate-400">
                <p>
                  Width: <span className="text-white">120 cm</span>
                </p>
                <p>
                  Height: <span className="text-white">200 cm</span>
                </p>
                <p>
                  Weight: <span className="text-white">90 g</span>
                </p>
              </div>
            </div>

            {/* Purchase Info */}
            <div className="bg-[#18262f] rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm">Purchase Information</h3>
              <div className="text-xs text-slate-400">
                <p>
                  Purchase Cost: <span className="text-white">$60.00</span>
                </p>
                <p>
                  Vendor: <span className="text-white">Adidas Official</span>
                </p>
              </div>
            </div>

            {/* Sales Info */}
            <div className="bg-[#18262f] rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm">Sales Information</h3>
              <div className="grid grid-cols-2 text-xs text-slate-400 gap-y-2">
                <p>
                  Retail Price: <span className="text-white">$80.00</span>
                </p>
                <p>
                  Wholesale Price: <span className="text-white">$70.00</span>
                </p>
                <p>
                  Margin: <span className="text-white">$20.00</span>
                </p>
                <p>
                  Profit: <span className="text-white">$22.00</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Side (Stock + Reorder Points) */}
          <div className="space-y-6">
            {/* Stock */}
            <div className="bg-[#18262f] rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm">Stock</h3>
              <p className="text-3xl font-bold">980</p>
              <button className="text-green-400 text-xs">Adjust Stock</button>

              <div className="mt-3 space-y-2 text-xs text-slate-400">
                <p>
                  Warehouse BDG: <span className="text-white">900</span>
                </p>
                <p>
                  Warehouse JKT: <span className="text-white">220</span>
                </p>
                <p>
                  Warehouse MLG: <span className="text-white">150</span>
                </p>
                <p>
                  Warehouse SBY: <span className="text-white">35</span>
                </p>
                <p>
                  Warehouse BKS: <span className="text-white">18</span>
                </p>
              </div>
            </div>

            {/* Reorder Points */}
            <div className="bg-[#18262f] rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm">Reorder Points</h3>
              <div className="text-xs text-slate-400 space-y-3">
                <div>
                  <p className="text-white font-medium">Warehouse BDG</p>
                  <p>Reorder Qty: 50 • Purchase Order: Adidas Official</p>
                </div>
                <div>
                  <p className="text-white font-medium">Warehouse JKT</p>
                  <p>Reorder Qty: 30 • Purchase Order: Adidas Official</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
}

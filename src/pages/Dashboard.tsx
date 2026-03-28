import type { Product } from "../types";

interface Props {
  products: Product[];
}

export default function Dashboard({ products }: Props) {

  // จำนวนชนิดสินค้า
  const totalItems = products.length;

  // มูลค่ารวมสต๊อก
  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  // ของหมด
  const outOfStock = products.filter(
    p => p.quantity === 0
  ).length;

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* จำนวนสินค้า */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-gray-500">จำนวนรายการสินค้า</p>
          <h2 className="text-3xl font-bold">
            {totalItems}
          </h2>
        </div>

        {/* มูลค่ารวม */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-gray-500">มูลค่ารวมของสต๊อก</p>
          <h2 className="text-3xl font-bold text-green-600">
            ฿{totalValue.toLocaleString()}
          </h2>
        </div>

        {/* ของหมด */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-gray-500">สินค้าหมด</p>
          <h2 className="text-3xl font-bold text-red-500">
            {outOfStock}
          </h2>
        </div>

      </div>
    </div>
  );
}
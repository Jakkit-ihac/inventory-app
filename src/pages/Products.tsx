import { useState } from "react";
import type { Product } from "../types";

interface Props {
  products: Product[];
  addProduct: Function;
  updateQuantity: Function;
  deleteProduct: Function;
}

export default function Products({
  products,
  addProduct,
  updateQuantity,
  deleteProduct,
}: Props) {

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-3xl font-bold">
        จัดการสินค้า
      </h1>

      {/* ✅ ฟอร์มเพิ่มสินค้า */}
      <div className="bg-white p-6 rounded-2xl shadow space-y-4">

        <h2 className="font-semibold">เพิ่มสินค้า</h2>

        <div className="grid md:grid-cols-4 gap-4">

          <input
            placeholder="ชื่อสินค้า"
            className="border p-2 rounded"
            onChange={e => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="ราคา"
            className="border p-2 rounded"
            onChange={e => setPrice(+e.target.value)}
          />

          <input
            type="number"
            placeholder="จำนวนเริ่มต้น"
            className="border p-2 rounded"
            onChange={e => setQuantity(+e.target.value)}
          />

          <button
            className="bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => addProduct(name, price, quantity)}
          >
            เพิ่มสินค้า
          </button>

        </div>
      </div>

      {/* ✅ ตารางสินค้า */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="grid grid-cols-5 bg-gray-100 p-4 font-semibold">
          <div>ชื่อสินค้า</div>
          <div>ราคา</div>
          <div>จำนวน</div>
          <div>สถานะ</div>
          <div className="text-right">จัดการ</div>
        </div>

        {products.map(p => (
          <div
            key={p.id}
            className="grid grid-cols-5 p-4 border-t items-center"
          >
            <div>{p.name}</div>
            <div>฿{p.price}</div>
            <div>{p.quantity}</div>

            <div>
              {p.quantity === 0
                ? <span className="text-red-500">Out of Stock</span>
                : <span className="text-green-600">Available</span>}
            </div>

            {/* ✅ ปุ่มจัดการ */}
            <div className="flex justify-end gap-2">

              {/* เพิ่ม */}
              <button
                className="bg-green-500 text-white px-3 rounded"
                onClick={() => updateQuantity(p.id, 1)}
              >
                +
              </button>

              {/* ลด (ห้ามต่ำกว่า 0) */}
              <button
                className="bg-yellow-500 text-white px-3 rounded"
                onClick={() => {
                  if (p.quantity > 0)
                    updateQuantity(p.id, -1);
                }}
              >
                -
              </button>

              {/* ลบ */}
              <button
                className="bg-red-500 text-white px-3 rounded"
                onClick={() => deleteProduct(p.id)}
              >
                ลบ
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
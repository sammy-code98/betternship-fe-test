import type { ProductCardI } from "../../staticData";

export interface CartItem extends ProductCardI {
  quantity: number;
  totalPrice: number;
}
export default function Cart({items}: {items:CartItem[]}) {
  return (
    <div className='bg-white border border-gray-400 shadow p-4 w-1/2 rounded-2xl'>
      {items.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
       
         <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  Qty: {item.quantity} × ${item.price}
                </p>
              </div>
              <span className="font-semibold">${item.totalPrice.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

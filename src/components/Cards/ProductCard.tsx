
interface ProductI {
  id: number;
  name: string;
  price: number;
  onAddToCart: (product: { id: number; name: string; price: number }) => void;
}

export default function ProductCard({ id, name, price, onAddToCart }: ProductI) {
  return (
    <div className='p-4 shadow rounded-2xl space-y-3'>
      <h3 className='text-xl text-black font-bold'>Name: {name}</h3>

      <p className='text-base text-black font-medium'>Price : $ {price} </p>
      <div className='flex justify-end'>
        <button className='bg-blue-400 text-white font-bold py-4 px-6 rounded-2xl cursor-pointer'
          onClick={() => onAddToCart({ id, name, price })}
      
        >Add to Cart</button>
      </div>
    </div>
  )
}

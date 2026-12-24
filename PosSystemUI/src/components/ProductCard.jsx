export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
      <img src={product.image} alt={product.title} className="w-full h-48 object-cover"/>
      <div className="p-4 flex-1 flex flex-col">
        <h2 className="text-lg font-bold mb-2">{product.title}</h2>
        <p className="text-gray-600 text-sm mb-4 flex-1">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-blue-600 font-bold text-lg">${product.price}</span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors cursor-pointer">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

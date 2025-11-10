'use client';

import Link from 'next/link';
import { Product } from '@/types/product';
import { useProducts } from '@/context/ProductContext';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { deleteProduct } = useProducts();
  const router = useRouter();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.ten}"?`)) {
      deleteProduct(product.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-800 flex-1">
            {product.ten}
          </h3>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
            {product.danhMuc}
          </span>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2 min-h-[3rem]">
          {product.moTa}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold text-blue-600">
              {formatPrice(product.gia)}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Số lượng: <span className="font-semibold">{product.soLuong}</span>
            </p>
          </div>
        </div>

        <div className="flex space-x-2">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 px-4 py-2 bg-green-600 text-white text-center rounded hover:bg-green-700 transition"
          >
            Chi tiết
          </Link>
          <Link
            href={`/edit/${product.id}`}
            className="flex-1 px-4 py-2 bg-yellow-500 text-white text-center rounded hover:bg-yellow-600 transition"
          >
            Sửa
          </Link>
          <button
            onClick={handleDelete}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}
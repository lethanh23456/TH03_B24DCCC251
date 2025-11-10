'use client';

import { useParams, useRouter } from 'next/navigation';
import { useProducts } from '@/context/ProductContext';
import Link from 'next/link';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getProductById, deleteProduct } = useProducts();
  
  const productId = Number(params.id);
  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Không tìm thấy sản phẩm
        </h1>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.ten}"?`)) {
      deleteProduct(product.id);
      router.push('/');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Quay lại
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  {product.ten}
                </h1>
                <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                  {product.danhMuc}
                </span>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-blue-600">
                  {formatPrice(product.gia)}
                </p>
                <p className="text-gray-600 mt-2">
                  Còn lại: <span className="font-semibold">{product.soLuong}</span> sản phẩm
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                Mô tả sản phẩm
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {product.moTa || 'Chưa có mô tả cho sản phẩm này.'}
              </p>
            </div>

            <div className="border-t border-gray-200 mt-8 pt-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Thông tin chi tiết
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Mã sản phẩm</p>
                  <p className="text-lg font-semibold text-gray-800">#{product.id}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Danh mục</p>
                  <p className="text-lg font-semibold text-gray-800">{product.danhMuc}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Giá bán</p>
                  <p className="text-lg font-semibold text-gray-800">{formatPrice(product.gia)}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Số lượng</p>
                  <p className="text-lg font-semibold text-gray-800">{product.soLuong}</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 mt-8">
              <Link
                href={`/edit/${product.id}`}
                className="flex-1 px-6 py-3 bg-yellow-500 text-white text-center rounded-lg hover:bg-yellow-600 transition font-medium"
              >
                Chỉnh sửa
              </Link>
              <button
                onClick={handleDelete}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
              >
                Xóa sản phẩm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
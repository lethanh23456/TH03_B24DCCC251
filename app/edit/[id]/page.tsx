'use client';

import { useParams, useRouter } from 'next/navigation';
import { useProducts } from '@/context/ProductContext';
import ProductForm from '@/components/ProductForm';
import { Product } from '@/types/product';
import Link from 'next/link';

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const { getProductById, updateProduct } = useProducts();
  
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

  const handleSubmit = (updatedProduct: Product) => {
    updateProduct(updatedProduct);
    alert('Cập nhật sản phẩm thành công!');
    router.push('/');
  };

  const handleCancel = () => {
    router.push('/');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <ProductForm
          product={product}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isEdit={true}
        />
      </div>
    </div>
  );
}
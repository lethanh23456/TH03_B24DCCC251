'use client';

import { useRouter } from 'next/navigation';
import { useProducts } from '@/context/ProductContext';
import ProductForm from '@/components/ProductForm';
import { Product } from '@/types/product';

export default function AddProductPage() {
  const router = useRouter();
  const { addProduct } = useProducts();

  const handleSubmit = (product: Omit<Product, 'id'>) => {
    addProduct(product);
    alert('Thêm sản phẩm thành công!');
    router.push('/');
  };

  const handleCancel = () => {
    router.push('/');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <ProductForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isEdit={false}
        />
      </div>
    </div>
  );
}
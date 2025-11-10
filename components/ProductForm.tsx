'use client';

import { useState, FormEvent } from 'react';
import { Product, DanhMuc } from '@/types/product';

interface ProductFormProps {
  product?: Product;
  onSubmit: (product: any) => void;  
  onCancel: () => void;
  isEdit?: boolean;
}

interface FormErrors {
  ten?: string;
  gia?: string;
  soLuong?: string;
  danhMuc?: string;
}

const danhMucOptions: DanhMuc[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

export default function ProductForm({ product, onSubmit, onCancel, isEdit = false }: ProductFormProps) {
  const [formData, setFormData] = useState({
    ten: product?.ten || '',
    danhMuc: product?.danhMuc || '' as DanhMuc | '',
    gia: product?.gia?.toString() || '',
    soLuong: product?.soLuong?.toString() || '',
    moTa: product?.moTa || ''
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

  
    if (!formData.ten.trim()) {
      newErrors.ten = 'Tên sản phẩm là bắt buộc';
    } else if (formData.ten.trim().length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }

  
    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }

   
    if (!formData.gia) {
      newErrors.gia = 'Giá là bắt buộc';
    } else if (Number(formData.gia) <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    } else if (isNaN(Number(formData.gia))) {
      newErrors.gia = 'Giá phải là số hợp lệ';
    }


    if (!formData.soLuong) {
      newErrors.soLuong = 'Số lượng là bắt buộc';
    } else if (Number(formData.soLuong) <= 0) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    } else if (!Number.isInteger(Number(formData.soLuong))) {
      newErrors.soLuong = 'Số lượng phải là số nguyên';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const productData = {
      ten: formData.ten.trim(),
      danhMuc: formData.danhMuc as DanhMuc,
      gia: Number(formData.gia),
      soLuong: Number(formData.soLuong),
      moTa: formData.moTa.trim()
    };

    if (isEdit && product) {
      onSubmit({ ...productData, id: product.id });
    } else {
      onSubmit(productData);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">
        {isEdit ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
      </h2>

  
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tên sản phẩm <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.ten}
          onChange={(e) => handleChange('ten', e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.ten ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
          placeholder="Nhập tên sản phẩm"
        />
        {errors.ten && <p className="text-red-500 text-sm mt-1">{errors.ten}</p>}
      </div>

  
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Danh mục <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.danhMuc}
          onChange={(e) => handleChange('danhMuc', e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.danhMuc ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
        >
          <option value="">Chọn danh mục</option>
          {danhMucOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.danhMuc && <p className="text-red-500 text-sm mt-1">{errors.danhMuc}</p>}
      </div>

    
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Giá (VNĐ) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.gia}
            onChange={(e) => handleChange('gia', e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.gia ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="0"
          />
          {errors.gia && <p className="text-red-500 text-sm mt-1">{errors.gia}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Số lượng <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.soLuong}
            onChange={(e) => handleChange('soLuong', e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.soLuong ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="0"
          />
          {errors.soLuong && <p className="text-red-500 text-sm mt-1">{errors.soLuong}</p>}
        </div>
      </div>

    
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mô tả
        </label>
        <textarea
          value={formData.moTa}
          onChange={(e) => handleChange('moTa', e.target.value)}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Nhập mô tả sản phẩm"
        />
      </div>

    
      <div className="flex space-x-4">
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
        >
          {isEdit ? 'Cập nhật' : 'Thêm sản phẩm'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-medium"
        >
          Hủy
        </button>
      </div>
    </form>
  );
}
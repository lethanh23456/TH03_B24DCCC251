'use client';

import { DanhMuc } from '@/types/product';

interface FilterProps {
  danhMuc: DanhMuc | 'Tất cả';
  onDanhMucChange: (value: DanhMuc | 'Tất cả') => void;
  minPrice: number;
  maxPrice: number;
  onMinPriceChange: (value: number) => void;
  onMaxPriceChange: (value: number) => void;
}

const danhMucOptions: (DanhMuc | 'Tất cả')[] = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

export default function Filter({
  danhMuc,
  onDanhMucChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange
}: FilterProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h3 className="text-lg font-semibold mb-4">Lọc sản phẩm</h3>
      
 
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Danh mục
        </label>
        <select
          value={danhMuc}
          onChange={(e) => onDanhMucChange(e.target.value as DanhMuc | 'Tất cả')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {danhMucOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

  
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Giá tối thiểu
          </label>
          <input
            type="number"
            value={minPrice || ''}
            onChange={(e) => onMinPriceChange(Number(e.target.value))}
            placeholder="0"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Giá tối đa
          </label>
          <input
            type="number"
            value={maxPrice || ''}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            placeholder="999999999"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
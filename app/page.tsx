'use client';

import { useState, useMemo } from 'react';
import { useProducts } from '@/context/ProductContext';
import SearchBar from '@/components/SearchBar';
import Filter from '@/components/Filter';
import ProductList from '@/components/ProductList';
import Pagination from '@/components/Pagination';
import { DanhMuc } from '@/types/product';

const PRODUCTS_PER_PAGE = 6;

export default function HomePage() {
  const { state } = useProducts();
  const [currentPage, setCurrentPage] = useState(1);
  
  
  const [searchTerm, setSearchTerm] = useState('');
  const [danhMuc, setDanhMuc] = useState<DanhMuc | 'Tất cả'>('Tất cả');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);

 
  const filteredProducts = useMemo(() => {
    let filtered = state.products;

    
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.ten.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

   
    if (danhMuc !== 'Tất cả') {
      filtered = filtered.filter(product => product.danhMuc === danhMuc);
    }

  
    if (minPrice > 0) {
      filtered = filtered.filter(product => product.gia >= minPrice);
    }
    if (maxPrice > 0) {
      filtered = filtered.filter(product => product.gia <= maxPrice);
    }

    return filtered;
  }, [state.products, searchTerm, danhMuc, minPrice, maxPrice]);

 
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);


  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    handleFilterChange();
  };

  const handleDanhMucChange = (value: DanhMuc | 'Tất cả') => {
    setDanhMuc(value);
    handleFilterChange();
  };

  const handleMinPriceChange = (value: number) => {
    setMinPrice(value);
    handleFilterChange();
  };

  const handleMaxPriceChange = (value: number) => {
    setMaxPrice(value);
    handleFilterChange();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Danh sách sản phẩm</h1>

      <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />

      <Filter
        danhMuc={danhMuc}
        onDanhMucChange={handleDanhMucChange}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onMinPriceChange={handleMinPriceChange}
        onMaxPriceChange={handleMaxPriceChange}
      />

      <ProductList products={currentProducts} />

      {filteredProducts.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalProducts={filteredProducts.length}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}
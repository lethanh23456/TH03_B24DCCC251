'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'bg-blue-700' : '';
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold">
            Quản Lý Sản Phẩm
          </Link>
          
          <div className="flex space-x-4">
            <Link
              href="/"
              className={`px-4 py-2 rounded hover:bg-blue-700 transition ${isActive('/')}`}
            >
              Trang Chủ
            </Link>
            <Link
              href="/add"
              className={`px-4 py-2 rounded hover:bg-blue-700 transition ${isActive('/add')}`}
            >
              Thêm Sản Phẩm
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
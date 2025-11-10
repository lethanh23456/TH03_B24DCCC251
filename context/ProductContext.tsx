'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product } from '@/types/product';
import { initialProducts } from '@/lib/initialData';


type ProductAction =
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number };


interface ProductState {
  products: Product[];
}


interface ProductContextType {
  state: ProductState;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;
}


const ProductContext = createContext<ProductContextType | undefined>(undefined);


function productReducer(state: ProductState, action: ProductAction): ProductState {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload]
      };
    
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        )
      };
    
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload)
      };
    
    default:
      return state;
  }
}


export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(productReducer, {
    products: initialProducts
  });

 
  const addProduct = (product: Omit<Product, 'id'>) => {
    const newId = state.products.length > 0 
      ? Math.max(...state.products.map(p => p.id)) + 1 
      : 1;
    
    const newProduct: Product = {
      ...product,
      id: newId
    };

    dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
  };

  const updateProduct = (product: Product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product });
  };

  const deleteProduct = (id: number) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: id });
  };

  const getProductById = (id: number): Product | undefined => {
    return state.products.find(product => product.id === id);
  };

  const value: ProductContextType = {
    state,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}


export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('error');
  }
  return context;
}
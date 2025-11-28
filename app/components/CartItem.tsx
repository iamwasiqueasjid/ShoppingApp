'use client';

import { CartItem as CartItemType } from '@/types';
import { removeFromCart, updateCartItemQuantity } from '../actions/cartActions';
import { useState } from 'react';
import Image from 'next/image';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleQuantityChange = async (newQuantity: number) => {
    setIsUpdating(true);
    await updateCartItemQuantity(item.product.id, newQuantity);
    setIsUpdating(false);
  };

  const handleRemove = async () => {
    setIsUpdating(true);
    await removeFromCart(item.product.id);
    setIsUpdating(false);
  };

  return (
    <div className="glass-effect rounded-2xl p-5 flex gap-5 group hover:border-purple-500/50 transition-all">
      <div className="relative w-28 h-28 flex-shrink-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          className="object-cover"
          sizes="112px"
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg text-white mb-1 group-hover:text-purple-400 transition">{item.product.name}</h3>
            <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded-full">{item.product.category}</span>
          </div>
          <button
            onClick={handleRemove}
            disabled={isUpdating}
            className="text-red-400 hover:text-red-300 transition p-2 hover:bg-red-500/10 rounded-lg disabled:opacity-50"
            title="Remove item"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </button>
        </div>
        
        <p className="text-gray-400 text-sm mb-3 line-clamp-1">{item.product.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">Quantity:</span>
            <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1">
              <button
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={isUpdating}
                className="w-8 h-8 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg hover:from-purple-700 hover:to-cyan-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold"
              >
                -
              </button>
              <span className="w-10 text-center font-bold text-white">{item.quantity}</span>
              <button
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={isUpdating || item.quantity >= item.product.stock}
                className="w-8 h-8 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg hover:from-purple-700 hover:to-cyan-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold"
              >
                +
              </button>
            </div>
            {item.quantity >= item.product.stock && (
              <span className="text-xs text-amber-400">Max stock</span>
            )}
          </div>
          
          <div className="text-right">
            <p className="text-xs text-gray-400 mb-1">${item.product.price.toFixed(2)} each</p>
            <p className="text-2xl font-bold gradient-text">
              ${(item.product.price * item.quantity).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

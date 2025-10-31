"use client";

import { useState } from "react";

interface PriceBreakdownProps {
  basePrice: number;
  numberOfPeople: number;
  onPromoApply: (code: string) => void;
  discount: number;
  promoCode?: string;
  isValidating: boolean;
}

export default function PriceBreakdown({
  basePrice,
  numberOfPeople,
  onPromoApply,
  discount,
  promoCode,
  isValidating,
}: PriceBreakdownProps) {
  const [promoInput, setPromoInput] = useState("");
  const [showPromo, setShowPromo] = useState(false);

  const subtotal = basePrice * numberOfPeople;
  const total = subtotal - discount;

  const handleApplyPromo = () => {
    if (promoInput.trim()) {
      onPromoApply(promoInput.trim());
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Price Summary</h3>

      {/* Price Details */}
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-gray-700">
          <span>
            ₹{basePrice.toLocaleString()} × {numberOfPeople}{" "}
            {numberOfPeople === 1 ? "person" : "people"}
          </span>
          <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount {promoCode && `(${promoCode})`}</span>
            <span className="font-semibold">-₹{discount.toLocaleString()}</span>
          </div>
        )}
      </div>

      {/* Promo Code Section */}
      {!promoCode && (
        <div className="mb-4">
          {!showPromo ? (
            <button
              onClick={() => setShowPromo(true)}
              className="text-blue-600 text-sm font-medium hover:text-blue-700"
            >
              Have a promo code?
            </button>
          ) : (
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  placeholder="Enter promo code"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isValidating}
                />
                <button
                  onClick={handleApplyPromo}
                  disabled={isValidating || !promoInput.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isValidating ? "..." : "Apply"}
                </button>
              </div>
              <p className="text-xs text-gray-500">
                Try: SAVE10 or FLAT100
              </p>
            </div>
          )}
        </div>
      )}

      {promoCode && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-green-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm font-semibold text-green-800">
                {promoCode} Applied
              </span>
            </div>
            <button
              onClick={() => onPromoApply("")}
              className="text-red-600 text-sm hover:text-red-700"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {/* Total */}
      <div className="border-t border-gray-300 pt-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-gray-800">Total</span>
          <span className="text-2xl font-bold text-blue-600">
            ₹{total.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="text-xs text-gray-500 space-y-1">
        <p className="flex items-start">
          <svg
            className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Free cancellation up to 24 hours before the experience
        </p>
        <p className="flex items-start">
          <svg
            className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          Secure payment with 100% booking guarantee
        </p>
      </div>
    </div>
  );
}
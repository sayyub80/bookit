"use client";

import { IAvailableDate, ISlot } from "@/types/experience";
import { useState } from "react";

interface SlotSelectorProps {
  availableDates: IAvailableDate[];
  selectedSlotId: string | null;
  onSelectSlot: (date: IAvailableDate, slot: ISlot) => void;
}

export default function SlotSelector({
  availableDates,
  selectedSlotId,
  onSelectSlot,
}: SlotSelectorProps) {
  
  const [selectedDate, setSelectedDate] = useState<IAvailableDate | null>(
    availableDates[0] || null
  );

  const formatDate = (dateString: string) => {
    // Add timezone handling to prevent off-by-one day errors
    const date = new Date(dateString + 'T00:00:00-00:00'); // Assume UTC or a fixed offset
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "UTC", // Ensure consistent date formatting
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">
        Select Date & Time
      </h3>

      {/* Date Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Choose Date
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {availableDates.map((dateObj) => (
            <button
              key={dateObj._id}
              onClick={() => setSelectedDate(dateObj)}
              className={`p-3 rounded-lg border-2 transition-all text-center ${
                selectedDate?._id === dateObj._id
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <div className="text-sm font-semibold text-gray-800">
                {formatDate(dateObj.date)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Time Slot Selection */}
      {selectedDate && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Choose Time Slot
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {selectedDate.slots.map((slot) => {
              const isSelected = selectedSlotId === slot._id;
              const isSoldOut = slot.spotsAvailable === 0; // <-- Correct: spotsAvailable

              return (
                <button
                  key={slot._id}
                  onClick={() => !isSoldOut && onSelectSlot(selectedDate, slot)}
                  disabled={isSoldOut}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    isSoldOut
                      ? "border-gray-200 bg-gray-50 cursor-not-allowed opacity-50"
                      : isSelected
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-semibold text-gray-800">
                        {slot.time}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        ₹{slot.price.toLocaleString()} per person
                      </div>
                    </div>
                    {isSoldOut ? (
                      <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-1 rounded">
                        Sold Out
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">
                        {slot.spotsAvailable} spots {/* <-- Correct: spotsAvailable */}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
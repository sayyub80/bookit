"use client";

import { useState, useEffect } from "react";

interface BookingFormData {
  userName: string;
  userEmail: string;
  userPhone: string;
}

interface BookingFormProps {
  onSubmit: (data: any) => void;
  isLoading: boolean;
  maxPeople: number;
  numberOfPeople: number; // Controlled by parent
  setNumberOfPeople: (num: number) => void; // Controlled by parent
}

export default function BookingForm({
  onSubmit,
  isLoading,
  maxPeople,
  numberOfPeople,
  setNumberOfPeople,
}: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    userName: "",
    userEmail: "",
    userPhone: "",
  });

  const [errors, setErrors] = useState<Partial<BookingFormData>>({});

  // Ensure numberOfPeople does not exceed maxPeople if maxPeople changes
  useEffect(() => {
    if (numberOfPeople > maxPeople) {
      setNumberOfPeople(maxPeople);
    }
  }, [maxPeople, numberOfPeople, setNumberOfPeople]);


  const validate = (): boolean => {
    const newErrors: Partial<BookingFormData> = {};

    if (formData.userName.trim().length < 2) {
      newErrors.userName = "Name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.userEmail)) {
      newErrors.userEmail = "Invalid email address";
    }

    const phoneRegex = /^[\d\s\-+()]{10,}$/;
    if (!phoneRegex.test(formData.userPhone)) {
      newErrors.userPhone = "Invalid phone number";
    }
    
    // Number of people validation is now implicit via the select max
    if (numberOfPeople < 1 || numberOfPeople > maxPeople) {
       // This shouldn't happen with the select, but good to have
       alert(`Number of people must be between 1 and ${maxPeople}`);
       return false;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ ...formData, numberOfPeople });
    }
  };

  const handleChange = (
    field: keyof BookingFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label
          htmlFor="userName"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Full Name *
        </label>
        <input
          type="text"
          id="userName"
          value={formData.userName}
          onChange={(e) => handleChange("userName", e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.userName ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Enter your full name"
          disabled={isLoading}
        />
        {errors.userName && (
          <p className="mt-1 text-sm text-red-600">{errors.userName}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="userEmail"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Email Address *
        </label>
        <input
          type="email"
          id="userEmail"
          value={formData.userEmail}
          onChange={(e) => handleChange("userEmail", e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.userEmail ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="your.email@example.com"
          disabled={isLoading}
        />
        {errors.userEmail && (
          <p className="mt-1 text-sm text-red-600">{errors.userEmail}</p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="userPhone"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Phone Number *
        </label>
        <input
          type="tel"
          id="userPhone"
          value={formData.userPhone}
          onChange={(e) => handleChange("userPhone", e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.userPhone ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="+91 1234567890"
          disabled={isLoading}
        />
        {errors.userPhone && (
          <p className="mt-1 text-sm text-red-600">{errors.userPhone}</p>
        )}
      </div>

      {/* Number of People */}
      <div>
        <label
          htmlFor="numberOfPeople"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Number of People *
        </label>
        <select
          id="numberOfPeople"
          value={numberOfPeople}
          onChange={(e) => setNumberOfPeople(parseInt(e.target.value))}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent border-gray-300`}
          disabled={isLoading}
        >
          {Array.from({ length: maxPeople }, (_, i) => i + 1).map((num) => (
            <option key={num} value={num}>
              {num} {num === 1 ? "Person" : "People"}
            </option>
          ))}
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isLoading ? "Processing..." : "Confirm and Book"}
      </button>
    </form>
  );
}
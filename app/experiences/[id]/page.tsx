"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import DetailsPageSkeleton from "@/components/skeletons/DetailsPageSkeleton"; 
import ErrorMessage from "@/components/ErrorMessage";
import { IAvailableDate, IExperience, ISlot } from "@/types/experience";
import { getISODate, isPastDate } from "@/lib/utils/dateHelpers";

export default function ExperienceDetails() {
  const params = useParams();
  const router = useRouter();
  const [experience, setExperience] = useState<IExperience | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDateObj, setSelectedDateObj] = useState<IAvailableDate | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<ISlot | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (params.id) {
      fetchExperience(params.id as string);
    }
  }, [params.id]);

  const fetchExperience = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const experienceId = Array.isArray(id) ? id[0] : id;
      const response = await fetch(`/api/experiences/${experienceId}`);
      const result = await response.json();

      if (result.success) {
        setExperience(result.data);
        if (result.data.availableDates && result.data.availableDates.length > 0) {
          const firstAvailableDate = result.data.availableDates.find(
            (d: IAvailableDate) => !isPastDate(d.date)
          );
          if (firstAvailableDate) {
            setSelectedDateObj(firstAvailableDate);
            const firstNonSoldOutSlot = firstAvailableDate.slots.find(
              (slot: ISlot) => slot.spotsAvailable > 0
            );
            setSelectedSlot(firstNonSoldOutSlot || null);
          }
        }
      } else {
        setError(result.error || "Failed to load experience");
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSlotSelect = (dateObj: IAvailableDate, slot: ISlot) => {
    setSelectedDateObj(dateObj);
    setSelectedSlot(slot);
    setQuantity(1);
  };

  const handleDateSelect = (dateObj: IAvailableDate) => {
    setSelectedDateObj(dateObj);
    const firstNonSoldOutSlot = dateObj.slots.find(
      (slot: ISlot) => slot.spotsAvailable > 0
    );
    setSelectedSlot(firstNonSoldOutSlot || null);
    setQuantity(1);
  };

  const handleConfirm = () => {
    if (!selectedSlot || !selectedDateObj) {
      alert("Please select a date and time slot");
      return;
    }
    if (quantity > selectedSlot.spotsAvailable) {
      alert(`Only ${selectedSlot.spotsAvailable} spots available for this slot.`);
      return;
    }
    const bookingData = {
      experienceId: experience?._id,
      experienceTitle: experience?.title,
      experienceImage: experience?.image,
      date: selectedDateObj.date,
      slot: selectedSlot,
      quantity: quantity,
    };
    sessionStorage.setItem("bookingData", JSON.stringify(bookingData));
    router.push("/checkout");
  };

  if (loading) return <DetailsPageSkeleton />;
  
  if (error)
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ErrorMessage
          message={error}
          onRetry={() => fetchExperience(params.id as string)}
        />
      </div>
    );
    
  if (!experience) return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ErrorMessage message="Experience not found" />
    </div>
  );

  const subtotal = selectedSlot ? selectedSlot.price * quantity : 0;
  const taxes = subtotal * 0.05; 
  const total = subtotal + taxes;

  const formatDisplayDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00-00:00');
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => router.back()}
          className="flex items-center text-sm text-slate-600 hover:text-indigo-600 mb-6 font-medium"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="relative h-96 w-full rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <Image
                src={experience.images[0]}
                alt={experience.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h1 className="text-3xl font-bold text-slate-800 mb-2 text-balance">
                {experience.title}
              </h1>
              <p className="text-slate-600 leading-relaxed">
                {experience.description}
              </p>
            </div>

            {/* Date Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-slate-800 mb-4">
                Choose date
              </h2>
              <div className="flex flex-wrap gap-3">
                {experience.availableDates.map((dateObj) => {
                  const displayDate = formatDisplayDate(dateObj.date);
                  const isActive = selectedDateObj?._id === dateObj._id;
                  const past = isPastDate(dateObj.date); 

                  return (
                    <button
                      key={dateObj._id}
                      onClick={() => !past && handleDateSelect(dateObj)}
                      disabled={past}
                      className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-md"
                          : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                      } ${past ? "opacity-50 cursor-not-allowed line-through" : ""}`}
                    >
                      {displayDate}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slot Selection */}
            {selectedDateObj && (
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-xl font-semibold text-slate-800 mb-4">
                  Choose time
                </h2>
                <div className="flex flex-wrap gap-3 mb-4">
                  {selectedDateObj.slots.map((slot) => {
                    const isActive = selectedSlot?._id === slot._id;
                    const isSoldOut = slot.spotsAvailable === 0;
                    const spotsLeft = slot.spotsAvailable;

                    return (
                      <button
                        key={slot._id}
                        onClick={() => !isSoldOut && handleSlotSelect(selectedDateObj, slot)}
                        disabled={isSoldOut}
                        className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 relative ${
                          isActive
                            ? "bg-indigo-600 text-white shadow-md"
                            : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                        } ${isSoldOut ? "bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed" : ""}`}
                      >
                        {slot.time}
                        {!isSoldOut && spotsLeft > 0 && (
                            <span className={`ml-2 text-xs font-normal ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                                {spotsLeft} left
                            </span>
                        )}
                        {isSoldOut && (
                            <span className="ml-2 text-xs font-normal">
                                Sold out
                            </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-500">
                  All times are in IST (GMT +5:30)
                </p>
              </div>
            )}

            {/* --- NEW SECTIONS --- */}
            
            {/* Highlights */}
            {experience.highlights && experience.highlights.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-xl font-semibold text-slate-800 mb-4">Highlights</h2>
                <ul className="space-y-3">
                  {experience.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-5 h-5 text-indigo-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-slate-600">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Included / Not Included */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {experience.included && experience.included.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">What's Included</h3>
                  <ul className="space-y-2">
                    {experience.included.map((item, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {experience.notIncluded && experience.notIncluded.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Not Included</h3>
                  <ul className="space-y-2">
                    {experience.notIncluded.map((item, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        <svg className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* About Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-slate-800 mb-2">About</h2>
              <p className="text-slate-600 leading-relaxed">
                {experience.longDescription || experience.description || "No additional information available."}
              </p>
            </div>
            
            {/* --- END NEW SECTIONS --- */}

          </div>

          {/* Right Column - Booking Summary/Confirm */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 sticky top-24">
              <div className="flex justify-between items-baseline mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Starts at</h3>
                <span className="text-2xl font-bold text-slate-800">
                  ₹{experience.basePrice.toLocaleString()}
                </span>
              </div>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center text-slate-700">
                  <span className="font-medium">Quantity</span>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-9 h-9 flex items-center justify-center border border-slate-300 rounded-lg hover:bg-slate-100 text-xl font-medium transition-colors"
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <span className="font-bold text-lg w-10 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(selectedSlot?.spotsAvailable || 1, quantity + 1))}
                      className="w-9 h-9 flex items-center justify-center border border-slate-300 rounded-lg hover:bg-slate-100 text-xl font-medium transition-colors"
                      disabled={!selectedSlot || quantity >= (selectedSlot.spotsAvailable || 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="border-t border-slate-100 pt-4 space-y-2">
                  <div className="flex justify-between text-slate-700">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span className="font-medium">Taxes (5%)</span>
                    <span className="font-medium">₹{taxes.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-3 flex justify-between items-center text-xl font-bold text-slate-800">
                  <span>Total</span>
                  <span>₹{total.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                disabled={!selectedSlot || quantity === 0 || quantity > (selectedSlot?.spotsAvailable || 0)}
                className="w-full bg-yellow-500 text-white px-6 py-3.5 rounded-lg font-semibold text-base hover:bg-yellow-600 transition-all duration-300 shadow-md hover:shadow-lg disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
              >
                {selectedSlot ? 'Confirm' : 'Select a time'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
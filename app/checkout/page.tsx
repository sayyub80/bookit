"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import LoadingSpinner from "@/components/LoadingSpinner";
import Modal from "@/components/Modal"; 
import { ISlot } from "@/types/experience";

interface BookingData {
  experienceId: string;
  experienceTitle: string;
  experienceImage: string;
  date: string;
  slot: ISlot;
  quantity: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [isValidatingPromo, setIsValidatingPromo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({
    title: "",
    message: "",
    type: "success" as "success" | "error",
  });
  

  useEffect(() => {
    const data = sessionStorage.getItem("bookingData");
    if (!data) {
      router.push("/");
      return;
    }
    const parsedData: BookingData = JSON.parse(data);
    
    if (parsedData.slot.spotsAvailable < parsedData.quantity || parsedData.quantity <= 0) {
      alert("Selected quantity is not available for this slot. Please re-select.");
      router.push(`/experiences/${parsedData.experienceId}`);
      return;
    }
    setBookingData(parsedData);
  }, [router]);

  const calculateSubtotal = () => {
    if (!bookingData) return 0;
    return bookingData.slot.price * bookingData.quantity;
  };

  const calculateTaxes = (sub: number) => {
    return sub * 0.05; // 5% tax example
  };

  const calculateTotal = (sub: number, tax: number, disc: number) => {
    return sub + tax - disc;
  };

  const handleApplyPromo = async () => {
    if (!promoCode || !bookingData) {
      setPromoCode("");
      setDiscount(0);
      return;
    }

    setIsValidatingPromo(true);
    try {
      const response = await fetch("/api/promo/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promoCode: promoCode,
          basePrice: bookingData.slot.price,
          numberOfGuests: bookingData.quantity,
        }),
      });
      const result = await response.json();

      if (result.success) {
        setDiscount(result.data.pricing.discount);
        setModalContent({
          title: "Promo Applied!",
          message: `Promo code '${result.data.promoCode}' applied. You save ₹${result.data.pricing.discount.toLocaleString()}.`,
          type: "success",
        });
        setIsModalOpen(true);
      } else {
        setModalContent({
          title: "Invalid Code",
          message: result.error || "Invalid promo code",
          type: "error",
        });
        setIsModalOpen(true);
        setDiscount(0);
        setPromoCode("");
      }
    } catch (error) {
      setModalContent({
        title: "Error",
        message: "Failed to validate promo code. Please try again.",
        type: "error",
      });
      setIsModalOpen(true);
      setDiscount(0);
      setPromoCode("");
    } finally {
      setIsValidatingPromo(false);
    }
  };
  

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingData || !agreeToTerms) return;
    if (!fullName || !email) {
      alert("Please fill in your name and email.");
      return;
    }
    setIsSubmitting(true);
    const currentSubtotal = calculateSubtotal();
    const currentTaxes = calculateTaxes(currentSubtotal);
    const currentTotal = calculateTotal(currentSubtotal, currentTaxes, discount);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experienceId: bookingData.experienceId,
          experienceTitle: bookingData.experienceTitle,
          selectedDate: bookingData.date,
          selectedSlotTime: bookingData.slot.time,
          selectedSlotId: bookingData.slot._id,
          numberOfGuests: bookingData.quantity,
          userDetails: {
            fullName: fullName,
            email: email,
          },
          pricing: {
            basePrice: bookingData.slot.price,
            numberOfGuests: bookingData.quantity,
            subtotal: currentSubtotal,
            taxes: currentTaxes,
            discount: discount,
            total: currentTotal,
          },
          promoCode: discount > 0 ? promoCode : undefined,
        }),
      });
      const result = await response.json();

      if (result.success) {
        sessionStorage.setItem("bookingResult", JSON.stringify(result.data));
        sessionStorage.removeItem("bookingData");
        window.location.href = "/result?status=success";
      } else {
        sessionStorage.setItem("bookingError", result.error || "Booking failed");
        router.push("/result?status=error");
      }
    } catch (error: any) {
      sessionStorage.setItem("bookingError", error.message || "Something went wrong");
      router.push("/result?status=error");
    }
  };

  if (!bookingData) {
    return <LoadingSpinner />;
  }

  const subtotal = calculateSubtotal();
  const taxes = calculateTaxes(subtotal);
  const total = calculateTotal(subtotal, taxes, discount);

  return (
    <>
      {/* --- Render the Modal --- */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalContent.title}
        type={modalContent.type}
      >
        {modalContent.message}
      </Modal>
      {/* ------------------------ */}

      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            onClick={() => router.back()}
            className="flex items-center text-sm text-slate-600 hover:text-indigo-600 mb-6 font-medium"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Checkout
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Form */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100">
              <form onSubmit={handleSubmitBooking} className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1">
                    Full name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1 block w-full border border-slate-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="mt-1 block w-full border border-slate-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div className="flex items-end space-x-3">
                  <div className="flex-1">
                    <label htmlFor="promoCode" className="block text-sm font-medium text-slate-700 mb-1">
                      Promo code
                    </label>
                    <input
                      type="text"
                      id="promoCode"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="Enter promo code"
                      className="mt-1 block w-full border border-slate-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={isValidatingPromo}
                    className="bg-slate-200 text-slate-800 px-5 py-3 rounded-lg font-semibold hover:bg-slate-300 transition-colors text-sm h-[50px] flex items-center justify-center disabled:opacity-50"
                  >
                    {isValidatingPromo ? "..." : "Apply"}
                  </button>
                </div>
                <div className="pt-4">
                  <div className="flex items-start">
                    <input
                      id="agreeToTerms"
                      name="agreeToTerms"
                      type="checkbox"
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mt-0.5"
                      required
                    />
                    <label htmlFor="agreeToTerms" className="ml-3 block text-sm text-slate-600">
                      I agree to the <a href="#" className="font-medium text-indigo-600 hover:underline">Terms of Service</a> and <a href="#" className="font-medium text-indigo-600 hover:underline">Safety Policy</a>.
                    </label>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting || !agreeToTerms || !fullName || !email}
                  className="w-full bg-yellow-500 text-white px-6 py-3.5 rounded-lg font-semibold text-base hover:bg-yellow-600 transition-all duration-300 shadow-md hover:shadow-lg disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed mt-6"
                >
                  {isSubmitting ? "Processing..." : "Pay and Confirm"}
                </button>
              </form>
            </div>

            {/* Right Column - Summary */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Summary</h2>
                
                {/* Item */}
                <div className="flex gap-4 mb-6">
                  <div className="relative w-24 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={bookingData.experienceImage}
                      alt={bookingData.experienceTitle}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-800 mb-1 line-clamp-1">
                      {bookingData.experienceTitle}
                    </h3>
                    <div className="space-y-0.5 text-sm text-slate-600">
                      <p>{new Date(bookingData.date + 'T00:00:00-00:00').toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' })}</p>
                      <p>{bookingData.slot.time} • {bookingData.quantity} {bookingData.quantity > 1 ? "people" : "person"}</p>
                    </div>
                  </div>
                </div>
                
                {/* Price Breakdown */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-slate-700">
                    <span>Subtotal</span>
                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Taxes & Fees (5%)</span>
                    <span className="font-medium">₹{taxes.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Discount ({promoCode})</span>
                      <span>-₹{discount.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
                    </div>
                  )}
                  <div className="border-t border-slate-200 pt-4 mt-4 flex justify-between items-center">
                    <span className="text-lg font-bold text-slate-800">Total</span>
                    <span className="text-xl font-bold text-indigo-600">
                      ₹{total.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
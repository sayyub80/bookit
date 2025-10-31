"use client";

export const dynamic = 'force-dynamic';
import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import LoadingSpinner from "@/components/LoadingSpinner";
import { IBooking } from "@/types/booking";
import ResultSkeleton from "@/components/skeletons/ResultSkeleton";


function ResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const status = searchParams.get("status");
  const bookingRef = searchParams.get("ref");
  const errorMsg = searchParams.get("error");
  
  const [booking, setBooking] = useState<IBooking | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    
    if (status === "success") {
      if (bookingRef) {
        setBooking({ bookingReference: bookingRef } as IBooking);
      } 
      // Fallback to sessionStorage (your old method)
      else if (typeof window !== "undefined") {
        const bookingData = sessionStorage.getItem("bookingResult");
        if (bookingData) {
          try {
            setBooking(JSON.parse(bookingData));
            sessionStorage.removeItem("bookingResult");
          } catch (e) {
            console.error("Failed to parse booking data:", e);
            setError("Failed to load booking details.");
          }
        } else {
          console.error("Result page: status=success but no booking data in URL or session storage.");
          setError("Booking data not found.");
        }
      }
    } else if (status === "error") {
      // First try to get from URL params
      if (errorMsg) {
        setError(decodeURIComponent(errorMsg)); // Decode the error message
      }
      // Fallback to sessionStorage
      else if (typeof window !== "undefined") {
        const errorMessage = sessionStorage.getItem("bookingError");
        setError(errorMessage || "Booking failed");
        sessionStorage.removeItem("bookingError");
      } else {
        setError("An unknown error occurred.");
      }
    } else {
      router.push("/");
      return;
    }
    
    setLoading(false);
  }, [status, bookingRef, errorMsg, router]); 

  if (loading) {
    return <ResultSkeleton />; 
  }

  if (status === "success" && (booking || bookingRef)) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 text-center max-w-md w-full border border-gray-100">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 rounded-full p-4">
            <svg
              className="w-16 h-16 text-green-500"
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
          </div>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-4">
          Booking Confirmed!
        </h1>
        <p className="text-slate-600 mb-2">Your booking is complete. A confirmation email has been sent.</p>
        <p className="text-slate-600 mb-8">
          Ref ID:{" "}
          <span className="font-semibold text-indigo-600 text-lg">
            {bookingRef || booking?.bookingReference || "N/A"}
          </span>
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 rounded-lg shadow-sm text-base font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  // Error State
  if (status === "error") {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 text-center max-w-md w-full border border-gray-100">
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 rounded-full p-4">
            <svg
              className="w-16 h-16 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-4">
          Booking Failed
        </h1>
        <p className="text-slate-600 mb-8">
          {error || "An unexpected error occurred."}
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 rounded-lg shadow-sm text-base font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return <LoadingSpinner />;
}


export default function ResultPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <Suspense fallback={<ResultSkeleton />}>
        <ResultContent />
      </Suspense>
    </div>
  );
}
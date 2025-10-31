"use client";

import { motion, AnimatePresence } from "framer-motion";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  type: "success" | "error";
  children: React.ReactNode;
}

// Custom icons to match the new theme
const SuccessIcon = () => (
  <div className="mx-auto flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
    <svg
      className="h-8 w-8 text-green-600"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  </div>
);

const ErrorIcon = () => (
  <div className="mx-auto flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-red-100">
    <svg
      className="h-8 w-8 text-red-600"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  </div>
);

export default function Modal({
  isOpen,
  onClose,
  title,
  type,
  children,
}: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto"
          aria-labelledby="modal-title"
          role="dialog"
          aria-modal="true"
        >
          {/* This is the main centering container.
            It's a flexbox positioned fixed, covering the whole screen,
            and it centers its children both vertically and horizontally.
          */}
          <div className="flex min-h-screen items-center justify-center p-4">
            
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={onClose} // Close modal on overlay click
            />

            {/* Modal content */}
            <motion.div
              className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="flex w-full flex-col text-center">
                {/* Icon */}
                {type === "success" ? <SuccessIcon /> : <ErrorIcon />}
                
                {/* Title */}
                <h3
                  className="mt-5 text-xl font-semibold leading-6 text-slate-900"
                  id="modal-title"
                >
                  {title}
                </h3>
                
                {/* Message */}
                <div className="mt-2">
                  <p className="text-sm text-slate-600">{children}</p>
                </div>
              </div>
              
              {/* Close Button */}
              <div className="mt-6">
                <button
                  type="button"
                  className="inline-flex w-full justify-center rounded-lg border border-transparent bg-indigo-600 px-4 py-2.5 text-base font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors sm:text-sm"
                  onClick={onClose}
                >
                  OK
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
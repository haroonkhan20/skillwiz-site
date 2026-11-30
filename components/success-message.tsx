"use client";

import { CheckCircle } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      role="presentation"
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white px-7 py-9 text-center text-slate-900 shadow-2xl sm:px-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-success-title"
        aria-describedby="registration-success-message"
      >
        <div className="mb-5 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <h2 id="registration-success-title" className="mb-3 text-2xl font-semibold sm:text-3xl">
          {title}
        </h2>
        <p id="registration-success-message" className="mx-auto mb-7 max-w-md text-slate-600">
          {message}
        </p>

        <button
          onClick={onContinue}
          className="rounded-md bg-[#335f92] px-8 py-3 font-medium text-white transition hover:bg-[#244b78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#335f92]"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}

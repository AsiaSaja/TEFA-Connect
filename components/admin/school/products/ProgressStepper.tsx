'use client';

import { useState } from "react";

interface Step {
  number: number;
  label: string;
}

export default function ProgressStepper() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps: Step[] = [
    { number: 1, label: "Informasi Dasar" },
    { number: 2, label: "Media Produk" },
    { number: 3, label: "Harga & Stok" },
    { number: 4, label: "Pengiriman" },
    { number: 5, label: "Info TEFA" },
    { number: 6, label: "SEO & Publis" },
  ];

  return (
    <div className="mb-12 bg-white rounded-xl shadow-sm p-6 border border-outline-variant transition-all hover:shadow-md">
      <div className="relative flex justify-between items-start">
        {/* Connection Line */}
        <div className="absolute top-5 left-[8%] right-[8%] h-0.5 bg-surface-container-highest -z-0 hidden md:block" />
        
        {/* Active Line Progress */}
        <div 
          className="absolute top-5 left-[8%] h-0.5 bg-primary -z-0 hidden md:block transition-all duration-500 ease-out" 
          style={{ width: `${((activeStep - 1) / (steps.length - 1)) * 84}%` }}
        />

        {steps.map((step) => {
          const isActive = step.number === activeStep;
          const isCompleted = step.number < activeStep;

          return (
            <button
              key={step.number}
              onClick={() => setActiveStep(step.number)}
              className="flex flex-col items-center gap-2 group cursor-pointer w-1/6 focus:outline-none relative z-10"
            >
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-label-md transition-all duration-300 transform group-hover:scale-110 active:scale-95 border-2 ${
                  isActive 
                    ? "bg-primary border-primary text-on-primary shadow-lg shadow-primary/20 scale-105" 
                    : isCompleted
                      ? "bg-secondary-container border-secondary-container text-on-secondary-container"
                      : "bg-white border-outline-variant text-outline hover:border-primary hover:text-primary"
                }`}
              >
                {isCompleted ? (
                  <span className="material-symbols-outlined text-[18px] font-bold">check</span>
                ) : (
                  step.number
                )}
              </div>
              <span 
                className={`text-caption transition-colors duration-300 text-center line-clamp-2 md:line-clamp-none max-w-[80px] md:max-w-none ${
                  isActive 
                    ? "font-bold text-primary" 
                    : isCompleted
                      ? "font-semibold text-secondary"
                      : "font-medium text-outline group-hover:text-primary"
                }`}
              >
                {step.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * StepIndicator — 3-step progress bar for the commission form.
 * Props:
 *   currentStep - 1 | 2 | 3
 *   steps       - array of step label strings
 */
export default function StepIndicator({ currentStep, steps }) {
  return (
    <div className="w-full">
      {/* Labels */}
      <div className="flex justify-between mb-3">
        {steps.map((label, i) => {
          const step = i + 1
          const isActive = step === currentStep
          const isCompleted = step < currentStep
          return (
            <div key={step} className="flex flex-col items-center flex-1">
              {/* Circle */}
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center mb-2
                  font-body font-bold text-sm border-2 transition-all duration-300
                  ${isCompleted
                    ? 'bg-brand-green border-brand-green text-black'
                    : isActive
                    ? 'bg-transparent border-brand-green text-brand-green'
                    : 'bg-transparent border-white/20 text-white/30'
                  }
                `}
              >
                {isCompleted ? (
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  step
                )}
              </div>
              {/* Label */}
              <span
                className={`font-body text-xs tracking-wider uppercase text-center hidden sm:block ${
                  isActive
                    ? 'text-brand-green font-semibold'
                    : isCompleted
                    ? 'text-white/60'
                    : 'text-white/25'
                }`}
              >
                {label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Progress bar */}
      <div className="relative h-0.5 bg-[#1f1f1f] rounded-full overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-brand-green rounded-full transition-all duration-500 ease-out"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
      </div>
    </div>
  )
}

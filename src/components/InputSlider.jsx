import React from 'react';

const InputSlider = ({ value, onChange, min, max, step, formatValue, className = '' }) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between items-center">
        <span className="text-lg font-semibold text-primary">
          {formatValue ? formatValue(value) : value}
        </span>
        <span className="text-sm text-gray-500">
          {min} - {formatValue ? formatValue(max) : max}
        </span>
      </div>
      
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="
          w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer
          slider-thumb:appearance-none slider-thumb:h-5 slider-thumb:w-5
          slider-thumb:rounded-full slider-thumb:bg-primary slider-thumb:cursor-pointer
          focus:outline-none focus:ring-2 focus:ring-primary/50
        "
        style={{
          background: `linear-gradient(to right, hsl(130, 60%, 50%) 0%, hsl(130, 60%, 50%) ${((value - min) / (max - min)) * 100}%, #e5e7eb ${((value - min) / (max - min)) * 100}%, #e5e7eb 100%)`
        }}
      />
    </div>
  );
};

export default InputSlider;
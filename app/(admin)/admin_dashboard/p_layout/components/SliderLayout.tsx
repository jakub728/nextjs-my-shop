"use client";
import { useState } from "react";
import { updateLayoutSlider } from "./../actions/layoutActions";

interface SliderLayoutProps {
  initialData?: string[];
}

export default function SliderLayout({ initialData }: SliderLayoutProps) {
  const [sliderIds, setSliderIds] = useState(initialData || Array(7).fill(""));

  const handleSaveSlider = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Zapisuję Slider:");
    await updateLayoutSlider({
      slider: sliderIds,
    });
  };

  return (
    <section>
      <h1 className="border-b my-2 text-xl font-bold">Slider</h1>
      <form onSubmit={handleSaveSlider} className="flex flex-col gap-2">
        {sliderIds.map((id, index) => (
          <div key={index}>
            <label>Produkt {index + 1}: </label>
            <input
              type="text"
              value={id}
              onChange={(e) => {
                const newIds = [...sliderIds];
                newIds[index] = e.target.value;
                setSliderIds(newIds);
              }}
              className="border rounded mx-2 p-1"
              placeholder={sliderIds[index] || "Wpisz ID..."}
            />
          </div>
        ))}
        <button className="w-50 mx-auto bg-green-500 p-2 rounded text-white mb-20 border-solid hover:bg-green-600 transition-colors">
          Zapisz
        </button>
      </form>
    </section>
  );
}

"use client";
import { useState } from "react";
import { updateLayoutGrid } from "./../actions/layoutActions";

interface GridLayoutProps {
  initialData?: {
    big: string[];
    medium: string[];
    small: string[];
  };
}

export default function GridLayout({ initialData }: GridLayoutProps) {
  const [gridIds, setGridIds] = useState({
    big: initialData?.big || ["", ""],
    medium: initialData?.medium || ["", ""],
    small: initialData?.small || Array(8).fill(""),
  });

  const handleSaveGrid = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Zapisuję Grid:", gridIds);
    await updateLayoutGrid({
      grid: gridIds,
    });
  };

  return (
    <section>
      <h1 className="border-b my-2 text-xl font-bold">Grid</h1>
      <form className="flex flex-col gap-2" onSubmit={handleSaveGrid}>
        {gridIds.big.map((id, index) => (
          <div key={`big-${index}`}>
            <label>Produkt {index + 1} (BIG): </label>
            <input
              type="text"
              value={id}
              onChange={(e) => {
                const newBig = [...gridIds.big];
                newBig[index] = e.target.value;
                setGridIds((prev) => ({ ...prev, big: newBig }));
              }}
              className="border rounded mx-2 p-1"
              placeholder="Wpisz ID..."
            />
          </div>
        ))}
        {gridIds.medium.map((id, index) => (
          <div key={`medium-${index}`}>
            <label>Produkt {index + 1} (MEDIUM): </label>
            <input
              type="text"
              value={id}
              onChange={(e) => {
                const newMedium = [...gridIds.medium];
                newMedium[index] = e.target.value;
                setGridIds((prev) => ({ ...prev, medium: newMedium }));
              }}
              className="border rounded mx-2 p-1"
              placeholder="Wpisz ID..."
            />
          </div>
        ))}
        {gridIds.small.map((id, index) => (
          <div key={`small-${index}`}>
            <label>Produkt {index + 1} (SMALL): </label>
            <input
              type="text"
              value={id}
              onChange={(e) => {
                const newSmall = [...gridIds.small];
                newSmall[index] = e.target.value;
                setGridIds((prev) => ({ ...prev, small: newSmall }));
              }}
              className="border rounded mx-2 p-1"
              placeholder="Wpisz ID..."
            />
          </div>
        ))}

        <button className="w-50 mx-auto bg-green-500 p-2 rounded text-white hover:bg-green-600 transition-colors">
          Zapisz
        </button>
      </form>
    </section>
  );
}

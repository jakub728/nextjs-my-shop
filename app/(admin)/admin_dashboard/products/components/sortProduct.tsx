"use client";
import { Menu } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Sort() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const delayDebounceFn = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      const currentQuery = params.get("query") || "";

      if (searchTerm !== currentQuery) {
        params.set("query", searchTerm);
      } else {
        params.delete("query");
      }

      router.push(`?${params.toString()}`, { scroll: false });
    }, 100);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`?${params.toString()}`, { scroll: false });
    setIsOpen(false);
  };

  return (
    <div className="relative flex justify-between items-center gap-2 p-2">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border rounded-md p-1 text-sm outline-none focus:ring-1 focus:ring-blue-500"
        placeholder="Szukaj..."
      />
      {isOpen && (
        <div className="absolute top-10 right-2 bg-white border shadow-md rounded-md p-2 flex flex-col gap-2 z-10 text-black min-w-[150px]">
          <button
            onClick={() => handleSort("newest")}
            className="hover:bg-gray-100 p-1 text-sm text-left rounded"
          >
            Najnowsze
          </button>
          <button
            onClick={() => handleSort("name_asc")}
            className="hover:bg-gray-100 p-1 text-sm text-left rounded"
          >
            Nazwa: A-Z
          </button>
          <button
            onClick={() => handleSort("price_asc")}
            className="hover:bg-gray-100 p-1 text-sm text-left rounded"
          >
            Cena: rosnąco
          </button>
          <button
            onClick={() => handleSort("price_desc")}
            className="hover:bg-gray-100 p-1 text-sm text-left rounded"
          >
            Cena: malejąco
          </button>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 hover:text-gray-600 transition-colors"
      >
        <span className="text-sm font-medium">Sortuj</span>
        <Menu size={20} />
      </button>
    </div>
  );
}

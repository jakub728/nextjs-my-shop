import TiltCard from "../components/home-tilt-card";
import Link from "next/link";
import { MOCK_PRODUCTS } from "@/types/mock";

export default function HomeGrid() {
  const cardStyle =
    "flex items-center justify-center text-white font-bold border rounded-lg overflow-hidden";

  return (
    <section className="px-4  mb-8 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[338px] gap-4 max-w-[1550px] w-full mx-auto">
        {/* ROW 1 & 2 (Left side on Desktop) */}

        <TiltCard
          className={`${cardStyle} bg-blue-300 lg:col-start-1 lg:row-start-1`}
          data={MOCK_PRODUCTS[0]}
        ></TiltCard>

        <TiltCard
          className={`${cardStyle} bg-blue-300 lg:col-start-1 lg:row-start-2`}
          data={MOCK_PRODUCTS[1]}
        ></TiltCard>

        {/* BIG CENTER CARD */}
        <TiltCard
          className={`${cardStyle} bg-blue-900 md:col-span-2 lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:row-span-2 shadow-xl text-4xl`}
          data={MOCK_PRODUCTS[2]}
        ></TiltCard>

        {/* ROW 1 & 2 (Right side on Desktop) */}
        <TiltCard
          className={`${cardStyle} bg-blue-300 lg:col-start-4 lg:row-start-1`}
          data={MOCK_PRODUCTS[3]}
        ></TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 lg:col-start-4 lg:row-start-2`}
          data={MOCK_PRODUCTS[4]}
        ></TiltCard>

        {/* ROW 3 */}
        <TiltCard
          className={`${cardStyle} bg-blue-300 lg:col-start-1 lg:row-start-3`}
          data={MOCK_PRODUCTS[5]}
        ></TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 lg:col-start-2 lg:row-start-3`}
          data={MOCK_PRODUCTS[6]}
        ></TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-700 md:col-span-2 lg:col-start-3 lg:col-span-2 lg:row-start-3`}
          data={MOCK_PRODUCTS[7]}
        ></TiltCard>

        {/* ROW 4 & 5 */}
        <TiltCard
          className={`${cardStyle} bg-blue-500 md:col-span-2 lg:col-start-1 lg:col-span-2 lg:row-start-4`}
          data={MOCK_PRODUCTS[8]}
        ></TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 lg:col-start-1 lg:row-start-5`}
          data={MOCK_PRODUCTS[9]}
        ></TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 lg:col-start-2 lg:row-start-5`}
          data={MOCK_PRODUCTS[10]}
        ></TiltCard>

        {/* BIG BOTTOM CARD */}
        <TiltCard
          className={`${cardStyle} bg-blue-900 md:col-span-2 lg:col-start-3 lg:col-span-2 lg:row-start-4 lg:row-span-2 shadow-xl text-4xl`}
          data={MOCK_PRODUCTS[11]}
        ></TiltCard>
      </div>
    </section>
  );
}

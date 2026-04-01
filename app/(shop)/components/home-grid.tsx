import TiltCard from "../components/home-tilt-card";

export default function HomeGrid() {
  const cardStyle =
    "flex items-center justify-center text-white font-bold border rounded-lg overflow-hidden";

  return (
    <section className="">
      <div className="grid grid-cols-4 auto-rows-[338px] gap-4 w-[1400px] mx-auto mb-4">
        {/* Row 1 & 2 */}
        <TiltCard
          className={`${cardStyle} bg-blue-300 md:col-start-1 md:row-start-1 aspect-square`}
        >
          Small
        </TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 md:col-start-1 md:row-start-2`}
        >
          Small
        </TiltCard>

        <TiltCard
          className={`${cardStyle} bg-blue-900 md:col-start-2 md:col-span-2 md:row-start-1 md:row-span-2 shadow-xl text-4xl aspect-square`}
        >
          BIG
        </TiltCard>

        <TiltCard
          className={`${cardStyle} bg-blue-300 md:col-start-4 md:row-start-1 aspect-square`}
        >
          Small
        </TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 md:col-start-4 md:row-start-2 aspect-square`}
        >
          Small
        </TiltCard>

        {/* Row 3 */}
        <TiltCard
          className={`${cardStyle} bg-blue-300 md:col-start-1 md:row-start-3 aspect-square`}
        >
          Small
        </TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 md:col-start-2 md:row-start-3 aspect-square`}
        >
          Small
        </TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-700 md:col-start-3 md:col-span-2 md:row-start-3 `}
        >
          Medium
        </TiltCard>

        {/* Row 4 & 5 */}
        <TiltCard
          className={`${cardStyle} bg-blue-500 md:col-start-1 md:col-span-2 md:row-start-4 h-[338px]`}
        >
          Medium
        </TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 md:col-start-1 md:row-start-5 aspect-square`}
        >
          Small
        </TiltCard>
        <TiltCard
          className={`${cardStyle} bg-blue-300 md:col-start-2 md:row-start-5 aspect-square`}
        >
          Small
        </TiltCard>

        <TiltCard
          className={`${cardStyle} bg-blue-900 md:col-start-3 md:col-span-2 md:row-start-4 md:row-span-2 shadow-xl text-4xl aspect-square`}
        >
          BIG
        </TiltCard>
      </div>
    </section>
  );
}

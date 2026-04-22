import { getLayout } from "./actions/layoutActions";
import SliderLayout from "./components/SliderLayout";
import GridLayout from "./components/GridLayout";

export default async function PageLayout() {
  const layout = await getLayout();

  const cleanGridData = layout?.gridIds
    ? JSON.parse(JSON.stringify(layout.gridIds))
    : null;

  console.log("layout:", layout);

  return (
    <div className="max-w-[1200px] w-full bg-grey-100 mx-auto h-full p-2 text-center">
      <SliderLayout initialData={layout?.sliderIds} />
      <GridLayout initialData={cleanGridData} />
    </div>
  );
}

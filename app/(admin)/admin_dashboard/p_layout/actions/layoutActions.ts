"use server";
import dbConnect from "@/lib/dbConnect";
import Layout from "@/lib/models/layoutSchema";
import { revalidatePath } from "next/cache";

export async function updateLayoutSlider(data: { slider: string[] }) {
  await dbConnect();

  const filter = { configName: "main-page" };
  const update = {
    sliderIds: data.slider,
  };

  await Layout.findOneAndUpdate(
    filter,
    { $set: update },
    {
      upsert: true,
      new: true,
    },
  );

  revalidatePath("/");
}

export async function updateLayoutGrid(data: {
  grid: {
    big: string[];
    medium: string[];
    small: string[];
  };
}) {
  await dbConnect();

  const filter = { configName: "main-page" };
  const update = {
    gridIds: {
      big: data.grid.big,
      medium: data.grid.medium,
      small: data.grid.small,
    },
  };

  await Layout.findOneAndUpdate(
    filter,
    { $set: update },
    {
      upsert: true,
      new: true,
    },
  );

  revalidatePath("/");
}

export async function getLayout() {
  await dbConnect();
  const layout = await Layout.findOne({ configName: "main-page" });
  return layout;
}

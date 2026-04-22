import { Schema, model, models } from "mongoose";

const layoutSchema = new Schema(
  {
    configName: { type: String, default: "main-page", unique: true },
    sliderIds: [{ type: String }],
    gridIds: {
      big: [{ type: String }],
      medium: [{ type: String }],
      small: [{ type: String }],
    },
  },
  { timestamps: true },
);

const Layout = models.Layout || model("Layout", layoutSchema);

export default Layout;

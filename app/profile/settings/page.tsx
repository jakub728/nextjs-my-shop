import { auth } from "@/auth";
import dbConnect from "@/lib/dbConnect";
import { redirect } from "next/navigation";
import User from "@/lib/models/userSchema";
import UpdateForm from "./_components/updateForm";

export default async function ProfileSettings() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/login");
  }

  await dbConnect();
  const user = await User.findOne({ email: session.user.email }).lean();
  const serializedUser = JSON.parse(JSON.stringify(user));

  return <UpdateForm initialData={serializedUser} />;
}

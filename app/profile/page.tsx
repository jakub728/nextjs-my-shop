import { signOut } from "@/auth";

export default function UserProfile() {
  return (
    <div className="w-100 mx-auto">
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/login" });
        }}
      >
        <button
          type="submit"
          className="bg-black text-white p-4 rounded-md text-center hover:bg-gray-800 transition-colors w-full"
        >
          Wyloguj
        </button>
      </form>
    </div>
  );
}

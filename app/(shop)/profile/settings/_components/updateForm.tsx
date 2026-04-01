"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateProfileSchema } from "@/lib/zod";
import { updateUser } from "@/lib/actions/userActions";
import { useState } from "react";
import { User } from "lucide-react";

export default function UpdateForm({ initialData }: { initialData: any }) {
  const [status, setStatus] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(
      updateProfileSchema.pick({
        name: true,
        lastName: true,
        phone: true,
        adress: true,
      }),
    ),
    defaultValues: {
      name: initialData?.name || "",
      lastName: initialData?.lastName || "",
      phone: initialData?.phone || "",
      adress: {
        street: initialData?.adress?.street || "",
        city: initialData?.adress?.city || "",
        postalCode: initialData?.adress?.postalCode || "",
        country: "Polska",
      },
    },
  });

  const onSubmit = async (data: any) => {
    setStatus(null);
    const result = await updateUser(data);
    if (result.error) {
      setStatus({ message: result.error, type: "error" });
    } else if (result.success) {
      setStatus({ message: result.success, type: "success" });
      setShowForm(false);
    }
  };

  const inputClass = `
    w-full border p-2.5 rounded-xl mt-1.5 outline-none transition-all sm:text-sm
    border-gray-300 dark:border-gray-700 
    bg-gray-50 dark:bg-gray-800 
    text-gray-900 dark:text-gray-100 
    focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400
    focus:bg-white dark:focus:bg-gray-900
  `;

  const labelClass =
    "text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 ml-1 mt-4";

  return (
    <div className="mx-auto">
      {!showForm ? (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors">
          <div className="bg-gradient-to-r from-white to-gray-700 dark:from-gray-700 dark:to-geay-300 px-8 py-5 flex justify-between items-center">
            <h2 className="text-xl font-black text-gray-800 dark:text-white uppercase tracking-tight">
              Profil użytkownika
            </h2>
            <button
              onClick={() => setShowForm(true)}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 px-5 rounded-full backdrop-blur-md transition-all uppercase tracking-widest border border-white/20"
            >
              Edytuj dane
            </button>
          </div>

          <div className="p-8 flex flex-col">
            <section className="space-y-1">
              {initialData.name || initialData.lastName ? (
                <>
                  <h3 className={labelClass}>Imię i nazwisko</h3>
                  <p className="text-gray-900 dark:text-gray-100 font-semibold text-xl pt-1">
                    {initialData?.name || ""} {initialData?.lastName || ""}
                  </p>
                </>
              ) : (
                <h3 className={labelClass}>Dodaj imię i nazwisko</h3>
              )}
              <h3 className={labelClass}>E-mail</h3>
              <p className="text-gray-900 dark:text-gray-100 font-semibold text-xl pt-1">
                {initialData?.email}
              </p>

              {initialData.phone ? (
                <>
                  <h3 className={labelClass}>Numer telefonu</h3>
                  <p className="text-gray-900 dark:text-gray-100 font-semibold text-xl pt-1">
                    {initialData?.phone || "Brak numeru"}
                  </p>
                </>
              ) : (
                <h3 className={labelClass}>Dodaj numer telefonu</h3>
              )}

              {initialData.adress ? (
                <>
                  <h3 className={labelClass}>Adres</h3>
                  <p className="text-gray-900 dark:text-gray-100 font-medium pt-1">
                    {initialData?.adress?.street || "Brak ulicy"}
                  </p>
                  <p className="text-gray-900 dark:text-gray-100 font-medium pt-1">
                    {initialData?.adress?.postalCode}{" "}
                    {initialData?.adress?.city}
                  </p>
                  <p className="text-gray-900 dark:text-gray-100 font-medium pt-1">
                    {initialData?.adress?.country}
                  </p>
                </>
              ) : (
                <h3 className={labelClass}>Dodaj adres</h3>
              )}
            </section>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500"
        >
          <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
            <div>
              <h2 className="text-xl font-black text-gray-800 dark:text-white uppercase tracking-tight">
                Edycja profilu
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="p-8 space-y-8">
            <div className="flex flex-col w-[50%] mx-auto gap-6">
              <div>
                <label className={labelClass}>Imię</label>
                <input
                  {...register("name")}
                  className={inputClass}
                  placeholder="Jan"
                />
                {errors.name && (
                  <p className="text-red-500 text-[10px] font-black mt-1 uppercase ml-1">
                    {errors.name.message as string}
                  </p>
                )}
              </div>
              <div>
                <label className={labelClass}>Nazwisko</label>
                <input
                  {...register("lastName")}
                  className={inputClass}
                  placeholder="Kowalski"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-[10px] font-black mt-1 uppercase ml-1">
                    {errors.lastName.message as string}
                  </p>
                )}
              </div>
              <div>
                <label className={labelClass}>Numer telefonu</label>
                <div className="relative">
                  <input
                    {...register("phone")}
                    className={inputClass}
                    placeholder="123456789"
                  />
                  <span className="absolute right-4 top-[1.15rem] text-gray-400 font-bold text-[10px]">
                    PL
                  </span>
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-[10px] font-black mt-1 uppercase ml-1">
                    {errors.phone.message as string}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800/40 p-6 rounded-2xl border border-gray-100 dark:border-gray-700/50 space-y-5 w-[50%] mx-auto">
              <h3 className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] flex items-center gap-2">
                Adres
              </h3>

              <div>
                <label className={labelClass}>Ulica i numer</label>
                <input {...register("adress.street")} className={inputClass} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Kod pocztowy</label>
                  <input
                    {...register("adress.postalCode")}
                    className={inputClass}
                    placeholder="00-000"
                  />
                  {errors.adress?.postalCode && (
                    <p className="text-red-500 text-[10px] font-black mt-1 uppercase ml-1">
                      {errors.adress.postalCode.message as string}
                    </p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Miasto</label>
                  <input {...register("adress.city")} className={inputClass} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Kraj</label>
                <input
                  {...register("adress.country")}
                  className={`${inputClass} bg-gray-200 dark:bg-gray-700 cursor-not-allowed text-gray-500 dark:text-gray-400 border-dashed opacity-75`}
                  readOnly
                />
              </div>
            </div>

            {status && (
              <div
                className={`p-4 rounded-xl border flex items-center gap-4 transition-all ${
                  status.type === "success"
                    ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300"
                    : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${status.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}
                >
                  {status.type === "success" ? "✓" : "!"}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider leading-tight">
                  {status.message}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-[50%] mx-auto">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 px-6 py-3.5 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded-xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                Powrót
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-[2] bg-blue-600 dark:bg-blue-500 text-white py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-700 dark:hover:bg-blue-600 shadow-lg shadow-blue-500/30 dark:shadow-blue-900/20 disabled:bg-gray-300 dark:disabled:bg-gray-800 transition-all flex justify-center items-center gap-3"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  "Zapisz profil"
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

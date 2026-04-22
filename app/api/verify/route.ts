import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import User from "@/lib/models/userSchema";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    if (!token) {
        return NextResponse.json({ error: "Brak tokenu" }, { status: 400 });
    }

    try {
        await dbConnect();

        const user = await User.findOneAndUpdate({ verificationToken: token }, {
            isVerified: true,
            verificationToken: null,
            $unset: { expireAt: "" }
        },
            { new: true }
        );

        if (!user) {
            return NextResponse.json({ error: "Link weryfikacyjny jest nieprawidłowy lub wygasł" }, { status: 400 });
        }

        return NextResponse.redirect(new URL("/user/login?verified=true", request.url));
    } catch (error) {
        return NextResponse.json({ error: "Wystąpił błąd podczas weryfikacji konta" }, { status: 500 });
    }
    
}
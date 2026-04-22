import { NextResponse } from "next/server";
import { SignJWT } from "jose";

export async function POST(request: Request) {
  const body = await request.json();
  const { username, password } = body;

  if (
    username === process.env.ADMIN_LOGIN &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const token = await new SignJWT({ role: "admin" })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("2h")
      .sign(secret);

    const response = NextResponse.json({ success: true });

    response.cookies.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7200,
      path: "/",
    });

    return response;
  }

  return NextResponse.json({ message: "Błędne dane" }, { status: 401 });
}

export async function GET() {
  const response = NextResponse.json({ success: true });

  response.cookies.delete({
    name: "admin_token",
    path: "/",
  });

  return response;
}

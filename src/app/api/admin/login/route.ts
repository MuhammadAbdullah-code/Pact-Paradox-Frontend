import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSession,
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_OPTIONS,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    let username: string | undefined;
    let password: string | undefined;

    const contentType = req.headers.get("content-type") || "";

    // Support both JSON and form-urlencoded (OAuth2 format)
    if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await req.formData();
      username = formData.get("username")?.toString();
      password = formData.get("password")?.toString();
    } else {
      // JSON format (existing admin panel)
      const body = await req.json();
      username = body.username || body.email; // Support both fields
      password = body.password;
    }

    if (!username || !password) {
      return NextResponse.json(
        { detail: [{ msg: "Username and password are required.", loc: ["body"] }] },
        { status: 422 },
      );
    }

    const result = await createAdminSession(username, password);

    if (!result.ok) {
      return NextResponse.json(
        { detail: [{ msg: result.error, loc: ["body"] }] },
        { status: 401 },
      );
    }

    // Return JWT token in response body
    const response = NextResponse.json({
      access_token: result.token,
      token_type: "bearer",
      username: result.username,
    });

    // Also set as httpOnly cookie for browser-based admin panel
    response.cookies.set(SESSION_COOKIE_NAME, result.token, SESSION_COOKIE_OPTIONS);

    return response;
  } catch {
    return NextResponse.json(
      { detail: [{ msg: "Invalid request format.", loc: ["body"] }] },
      { status: 422 },
    );
  }
}

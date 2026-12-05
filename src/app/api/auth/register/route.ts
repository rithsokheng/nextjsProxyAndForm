import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const registerData = await request.json();
    const response = await fetch(
      `${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      },
    );

    const responseBody = await response.text();
    let data: unknown;

    try {
      data = responseBody ? JSON.parse(responseBody) : null;
    } catch {
      data = { message: responseBody || response.statusText };
    }

    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      { message: "Unable to register account" },
      { status: 500 },
    );
  }
}

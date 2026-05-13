import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { verify } from "jsonwebtoken";
import errorHandler from "./helpers/errorHandler";

export async function proxy(request: NextRequest) {
  const cookiesStore = await cookies();
  const access_token = cookiesStore.get("Authorization")?.value;

  if (request.nextUrl.pathname.startsWith("/api/wishlists")) {
    try {
      const [tokenType, tokenValue] = access_token
        ? access_token.split(" ")
        : [null, null];

      if (tokenType !== "Bearer" || !tokenValue) {
        throw { message: "Invalid access token", status: 401 };
      }

      const payload = verify(tokenValue, process.env.JWT_SECRET as string) as {
        userId: string;
        username: string;
      };

      const requestHeaders = new Headers(request.headers);
      requestHeaders.set("x-user-id", payload.userId);
      requestHeaders.set("x-username", payload.username);

      const response = NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });

      return response;
    } catch (error) {
      return errorHandler(error);
    }
  }

  if (request.nextUrl.pathname.startsWith("/wishlists")) {
    if (!access_token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();
  }

  if (
    request.nextUrl.pathname === "/login" ||
    request.nextUrl.pathname === "/register"
  ) {
    if (access_token) {
      return NextResponse.redirect(new URL("/wishlists", request.url));
    }
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    "/api/wishlists/:path*",
    "/wishlists/:path*",
    "/login",
    "/register",
  ],
};

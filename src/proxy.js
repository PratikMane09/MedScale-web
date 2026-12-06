import { NextResponse } from "next/server";

export function proxy(request) {
  // Edge Redirect Modules
  // In production (Vercel/Cloudflare Edge), we inspect headers like 'x-vercel-ip-country' or 'cf-ipcountry'
  const country = request.headers.get("x-vercel-ip-country") || request.headers.get("cf-ipcountry") || "US";

  // Example Logic for Geo-Targeting & Internationalization (i18n)
  // If traffic comes from MENA region, we could rewrite to an Arabic localized path
  const menaCountries = ["AE", "SA", "QA", "KW", "OM", "BH", "EG", "JO", "LB"];
  
  if (menaCountries.includes(country)) {
    // request.nextUrl.pathname = `/ar${request.nextUrl.pathname}`;
    // For now, we inject a custom header to simulate edge localization routing
    const response = NextResponse.next();
    response.headers.set("x-localized-region", "mena-ar");
    return response;
  }

  // Example: West African patient pools
  const waCountries = ["NG", "GH", "CI", "SN"];
  if (waCountries.includes(country)) {
    const response = NextResponse.next();
    response.headers.set("x-localized-region", "west-africa-fr");
    return response;
  }

  // Default response
  const response = NextResponse.next();
  response.headers.set("x-detected-country", country);
  response.cookies.set("medscale_country", country, { path: "/", maxAge: 60 * 60 * 24 });
  return response;
}

export const config = {
  // Match specific paths to run the edge middleware
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};

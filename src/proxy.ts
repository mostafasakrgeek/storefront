import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
    const hostname = req.headers.get("host") ?? req.nextUrl.hostname ?? "";
    const tenantId = resolveTenantFromHostname(hostname);
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("X-Tenant", tenantId);

    const response = NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
        
    response.headers.set("X-Tenant", tenantId);

    return response;
}

function resolveTenantFromHostname(hostname: string): string {
    if (!hostname) {
        return "store1.yalla.online";
    }

    // Development/Localhost handling
    if (hostname.includes("localhost") || hostname.includes("127.0.0.1")) {
        return "store1.yalla.online";
    }
    
    const host = hostname.split(":")[0];
    const parts = host.split(".");

    // Check for valid domain structure
    if (parts.length < 3) {
        return "store1.yalla.online"; // Fallback to default if not enough parts
    }

    const subdomain = parts[0];

    // Exclude reserved subdomains
    if (subdomain === "www" || subdomain === "paysky") {
        return "store1.yalla.online"; // Fallback to default
    }

    return host;
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
    ],
};

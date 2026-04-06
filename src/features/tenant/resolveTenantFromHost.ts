export function resolveTenantFromHost(hostname: string): string {
    const sub = hostname.split(".")[0];
    if (!sub || sub === "www") return "default";
    return sub;
}

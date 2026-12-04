/**
 * Format the given URL by checking the protocol part and removing trailing "/".
 */
export function formatUrl(url: string): string {
    if (!url || !url.length) {
        return;
    }
    if (url.indexOf("http://") !== 0 && url.indexOf("https://") !== 0) {
        url = "https://" + url;
    }

    // Remove trailing "/"
    return url.replace(/\/+$/, "");
}

/** Canonical address of the Dream Mountain Odoo database. */
export const DMS_ODOO_URL = "https://www.dreammtn.com";

// Old and non-canonical hosts of our database: dreammtn.services (retired) and the
// bare dreammtn.com. They answer with a 301 to www.dreammtn.com, and a redirected
// POST loses its JSON-RPC body, so every call must go straight to the canonical host.
const DMS_LEGACY_HOST = /^https?:\/\/(www\.)?dreammtn\.(services|com)(?=[/?#]|$)/i;

/**
 * Rewrite an old Dream Mountain database URL to the canonical one; other URLs are
 * returned unchanged.
 */
export function normalizeDmsUrl(url: string): string {
    if (!url || !url.length) {
        return url;
    }
    return url.replace(DMS_LEGACY_HOST, DMS_ODOO_URL);
}

/**
 * Return the given string only if it's not null and not empty.
 */
export function isTrue(value: any): string {
    if (value && value.length) {
        return value;
    }
}

/**
 * Return the first element of an array if the array is not null and not empty.
 */
export function first(value: any[]): any {
    if (value && value.length) {
        return value[0];
    }
}

/**
 * Repeat the given string "n" times.
 */
export function repeat(str: string, n: number) {
    let result = "";
    while (n > 0) {
        result += str;
        n--;
    }
    return result;
}

/**
 * Truncate the given text to not exceed the given length.
 */
export function truncate(str: string, maxLength: number) {
    if (str.length > maxLength) {
        return str.substring(0, maxLength - 3) + "...";
    }
    return str;
}

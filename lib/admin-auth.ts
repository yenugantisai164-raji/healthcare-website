
import { createHmac, timingSafeEqual } from "node:crypto";

export function verifyAdminSession(token?: string): boolean {
    const secret = process.env.ADMIN_SESSION_SECRET;
    const username = process.env.ADMIN_USERNAME;

    if (!token || !secret || !username) return false;

    const [expiryText, receivedSignature] = token.split(".");

    if (!expiryText || !receivedSignature) return false;

    const expiresAt = Number(expiryText);

    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
        return false;
    }

    const expectedSignature = createHmac("sha256", secret)
        .update(`${username}:${expiresAt}`)
        .digest("hex");

    const received = Buffer.from(receivedSignature, "hex");
    const expected = Buffer.from(expectedSignature, "hex");

    if (received.length !== expected.length) return false;

    return timingSafeEqual(received, expected);
}

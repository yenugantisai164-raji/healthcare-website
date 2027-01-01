
import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";


export async function POST(request: NextRequest) {
    try {
        const { username, password } = await request.json();

        const adminUsername = process.env.ADMIN_USERNAME;
        const adminPassword = process.env.ADMIN_PASSWORD;
        const secret = process.env.ADMIN_SESSION_SECRET;

        if (!adminUsername || !adminPassword || !secret) {
            return NextResponse.json(
                { success: false, message: "Admin settings are missing." },
                { status: 500 }
            );
        }

        if (username !== adminUsername || password !== adminPassword) {
            return NextResponse.json(
                { success: false, message: "Invalid username or password." },
                { status: 401 }
            );
        }

        const expiresAt = Date.now() + 8 * 60 * 60 * 1000;

        const signature = createHmac("sha256", secret)
            .update(`${adminUsername}:${expiresAt}`)
            .digest("hex");

        const response = NextResponse.json({
            success: true,
            message: "Login successful",
        });

        response.cookies.set("admin_session", `${expiresAt}.${signature}`, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 8 * 60 * 60,
        });

        return response;
    } catch {
        return NextResponse.json(
            { success: false, message: "Login failed." },
            { status: 400 }
        );
    }
}

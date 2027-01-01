
import { NextResponse, connection } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import { verifyAdminSession } from "@/lib/admin-auth";

export async function GET() {
    // Wait for an actual request before accessing cookies
    await connection();

    try {
        // Verify admin login
        const cookieStore = await cookies();
        const session = cookieStore.get("admin_session")?.value;

        if (!verifyAdminSession(session)) {
            return NextResponse.json(
                { success: false, message: "Unauthorized. Please login." },
                { status: 401 }
            );
        }

        // Get Supabase environment variables
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseSecret = process.env.SUPABASE_SECRET_KEY;

        if (!supabaseUrl || !supabaseSecret) {
            return NextResponse.json(
                { success: false, message: "Supabase settings are missing." },
                { status: 500 }
            );
        }

        // Connect to Supabase
        const supabase = createClient(supabaseUrl, supabaseSecret);

        // Fetch patient feedback
        const { data, error } = await supabase
            .from("patient_feedback")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Feedback fetch error:", error.message);

            return NextResponse.json(
                { success: false, message: "Unable to fetch feedback." },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            feedback: data,
        });

    } catch (error) {
        console.error("Feedback API error:", error);

        return NextResponse.json(
            { success: false, message: "Something went wrong." },
            { status: 500 }
        );
    }
}

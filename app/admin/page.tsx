
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/admin-auth";
import AdminDashboard from "./AdminDashboard";

export const instant = false;

export default async function AdminPage() {
    const cookieStore = await cookies();
    const session = cookieStore.get("admin_session")?.value;

    if (!verifyAdminSession(session)) {
        redirect("/admin/login");
    }

    return <AdminDashboard />;
}

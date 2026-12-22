
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Appointment from "@/models/Appointment";
import mongoose from "mongoose";

// GET - Fetch all appointments
export async function GET() {
    try {
        await connectDB();

        const appointments = await Appointment.find().sort({
            createdAt: -1,
        });

        return NextResponse.json({
            success: true,
            appointments,
        });
    } catch (error) {
        console.error("GET Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Database connection failed",
                error: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        );
    }
}

// POST - Save new appointment
export async function POST(request: Request) {
    try {
        await connectDB();

        const body = await request.json();
        const { name, email, phone, date, service } = body;

        if (!name || !email || !phone || !date || !service) {
            return NextResponse.json(
                {
                    success: false,
                    message: "All fields are required",
                },
                { status: 400 }
            );
        }

        const newAppointment = await Appointment.create({
            name,
            email,
            phone,
            date,
            service,
        });

        return NextResponse.json({
            success: true,
            message: "Appointment saved successfully!",
            appointment: newAppointment,
        });
    } catch (error) {
        console.error("POST Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to save appointment",
                error: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        );
    }
}

// DELETE - Delete appointment
export async function DELETE(request: Request) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Valid appointment ID is required",
                },
                { status: 400 }
            );
        }

        const deletedAppointment =
            await Appointment.findByIdAndDelete(id);

        if (!deletedAppointment) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Appointment not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Appointment deleted successfully!",
        });
    } catch (error) {
        console.error("DELETE Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to delete appointment",
                error: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        );
    }
}

// PUT - Update appointment
export async function PUT(request: Request) {
    try {
        await connectDB();

        const body = await request.json();
        const { id, name, email, phone, date, service } = body;

        if (!id || !name || !email || !phone || !date || !service) {
            return NextResponse.json(
                {
                    success: false,
                    message: "All fields are required",
                },
                { status: 400 }
            );
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid appointment ID",
                },
                { status: 400 }
            );
        }

        const updatedAppointment =
            await Appointment.findByIdAndUpdate(
                id,
                { name, email, phone, date, service },
                { new: true, runValidators: true }
            );

        if (!updatedAppointment) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Appointment not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Appointment updated successfully!",
            appointment: updatedAppointment,
        });
    } catch (error) {
        console.error("PUT Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to update appointment",
                error: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        );
    }
}

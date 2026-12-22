
import mongoose, { Schema, model, models } from "mongoose";

const AppointmentSchema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        date: { type: String, required: true },
        service: { type: String, required: true },
    },
    { timestamps: true }
);

const Appointment =
    models.Appointment || model("Appointment", AppointmentSchema);

export default Appointment;

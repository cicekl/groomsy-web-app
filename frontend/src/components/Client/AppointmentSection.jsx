import "./Appointment.css";

export default function AppointmentSection({
    title,
    children
}) {
    return (
        <section className="appointment-section">

            <div className="appointment-section-header">

                <h2>{title}</h2>

            </div>

            {children}

        </section>
    );
}
import { CalendarDays, Clock, MapPin } from "lucide-react";
import SecondaryButton from "../buttons/SecondaryButton";
import "./Appointment.css";

export default function AppointmentCard({
    appointment,
    onCancel
}) {

    const date = new Date(
        `${appointment.date}T${appointment.time}`
    );

    const isUpcoming = date > new Date();

    const canCancel =
        isUpcoming &&
        appointment.status === "SCHEDULED" &&
        typeof onCancel === "function";

    return (
        <article className="appointment-card">

            <div className="appointment-card-date">

                <strong>{date.getDate()}</strong>

                <span>
                    {date.toLocaleDateString("hr-HR", {
                        month: "short"
                    })}
                </span>

            </div>

            <div className="appointment-card-info">

                <h3>
                    {appointment.petName} – {appointment.serviceName}
                </h3>

                <div className="appointment-card-details">

                    <span>
                        <CalendarDays size={17} />
                        {date.toLocaleDateString("hr-HR")}
                    </span>

                    <span>
                        <Clock size={17} />
                        {appointment.time.slice(0, 5)}
                    </span>

                </div>

                <div className="appointment-card-details">

                    <span>
                        <MapPin size={17} />
                        {appointment.salonName}
                    </span>

                    <span>
                        {Number(appointment.price).toFixed(2)} €
                    </span>

                </div>

            </div>

            {canCancel ? (

                <SecondaryButton
                    onClick={() => onCancel(appointment.id)}
                >
                    Otkaži
                </SecondaryButton>

            ) : (

                <span className="appointment-past">

                    {appointment.status === "CANCELLED"
                        ? "Otkazan termin"
                        : appointment.status === "COMPLETED"
                            ? "Završen termin"
                            : isUpcoming
                                ? "Rezerviran termin"
                                : "Prošli termin"}

                </span>

            )}

        </article>
    );
}
import { useState } from "react";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";

const sizeLabels = {
    SMALL: "S",
    MEDIUM: "M",
    LARGE: "L"
};

export default function SalonAppointmentCard({
    appointment,
    onComplete,
    onCancel
}) {

    const [loading, setLoading] = useState(false);

    const isScheduled = appointment.status === "SCHEDULED";
    const isCompleted = appointment.status === "COMPLETED";
    const isCancelled = appointment.status === "CANCELLED";

    const appointmentStart = new Date(
        `${appointment.date}T${appointment.time}`
    );

    const hasStarted = appointmentStart <= new Date();

    const handleAction = async (action) => {

        setLoading(true);

        try {
            await action(appointment.id);
        } finally {
            setLoading(false);
        }
    };

    return (
        <article className={`salon-appointment-card ${
            isCancelled ? "cancelled" : ""
        }`}>

            <div className="salon-appointment-time">
                {appointment.time.slice(0, 5)}
            </div>

            <div className="salon-appointment-info">

                <div className="salon-appointment-pet">

                    <strong>{appointment.petName}</strong>

                    <span>
                        {" · "}
                        {appointment.petBreed}
                        {" · "}
                        {sizeLabels[appointment.petSize] ??
                            appointment.petSize}
                    </span>

                </div>

                <p>
                    {appointment.serviceName}
                    {" · "}
                    {appointment.clientName}
                </p>

                {appointment.additionalNote && (
                    <p className="salon-appointment-note">
                        Napomena: {appointment.additionalNote}
                    </p>
                )}

            </div>

            <div className="salon-appointment-price">

                {Number(appointment.price).toLocaleString("hr-HR", {
                    style: "currency",
                    currency: "EUR"
                })}

            </div>

            <div className="salon-appointment-actions">

                {isScheduled && (
                    <>
                        <PrimaryButton
                            disabled={loading || !hasStarted}
                            onClick={() => handleAction(onComplete)}
                        >
                            Završi
                        </PrimaryButton>

                        <SecondaryButton
                            disabled={loading}
                            onClick={() => handleAction(onCancel)}
                        >
                            Otkaži
                        </SecondaryButton>
                    </>
                )}

                {isCompleted && (
                    <span className="appointment-status completed">
                        Završeno
                    </span>
                )}

                {isCancelled && (
                    <span className="appointment-status cancelled">
                        Otkazano
                    </span>
                )}

            </div>

        </article>
    );
}
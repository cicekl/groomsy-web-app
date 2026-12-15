import SalonAppointmentCard from "./SalonAppointmentCard";

export default function SalonAppointmentList({
    appointments,
    onComplete,
    onCancel
}) {

    const groupedAppointments = appointments.reduce(
        (groups, appointment) => {

            const date = appointment.date;

            if (!groups[date]) {
                groups[date] = [];
            }

            groups[date].push(appointment);

            return groups;

        }, {}
    );

    const formatDate = (date) => {

        return new Date(`${date}T00:00:00`)
            .toLocaleDateString("hr-HR", {
                weekday: "long",
                day: "numeric",
                month: "long"
            });
    };

    if (appointments.length === 0) {

        return (
            <div className="salon-reservations-empty">

                <h3>Nema rezervacija</h3>

                <p>
                    Trenutno nema rezervacija za odabrani salon.
                </p>

            </div>
        );
    }

    return (
        <div className="salon-appointments-list">

            {Object.entries(groupedAppointments)
                .sort(([dateA], [dateB]) =>
                    dateA.localeCompare(dateB)
                )
                .map(([date, dailyAppointments]) => (

                    <section
                        className="salon-appointment-group"
                        key={date}
                    >

                        <h3 className="salon-appointment-date">
                            {formatDate(date)}
                        </h3>

                        {dailyAppointments
                            .sort((a, b) =>
                                a.time.localeCompare(b.time)
                            )
                            .map((appointment) => (

                                <SalonAppointmentCard
                                    key={appointment.id}
                                    appointment={appointment}
                                    onComplete={onComplete}
                                    onCancel={onCancel}
                                />

                            ))}

                    </section>

                ))}

        </div>
    );
}
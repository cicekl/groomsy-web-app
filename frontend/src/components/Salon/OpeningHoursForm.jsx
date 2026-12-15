import { useState } from "react";
import PrimaryButton from "../buttons/PrimaryButton";

const days = [
    { value: "MONDAY", label: "Ponedjeljak" },
    { value: "TUESDAY", label: "Utorak" },
    { value: "WEDNESDAY", label: "Srijeda" },
    { value: "THURSDAY", label: "Četvrtak" },
    { value: "FRIDAY", label: "Petak" },
    { value: "SATURDAY", label: "Subota" },
    { value: "SUNDAY", label: "Nedjelja" }
];

export default function OpeningHoursForm({
    openingHours,
    onSave,
    isOwner
}) {

    const [hours, setHours] = useState(() =>
        days.map((day) => {

            const existing = openingHours.find(
                (item) => item.dayOfWeek === day.value
            );

            return {
                dayOfWeek: day.value,
                openTime: existing?.openTime?.slice(0, 5) ?? "09:00",
                closeTime: existing?.closeTime?.slice(0, 5) ?? "17:00",
                closed: existing?.closed ?? true
            };
        })
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (dayOfWeek, field, value) => {

        setHours((previous) =>
            previous.map((day) =>
                day.dayOfWeek === dayOfWeek
                    ? { ...day, [field]: value }
                    : day
            )
        );

        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isOwner) return;

        setError("");
        setSuccess("");

        const invalidHours = hours.some(
            (day) =>
                !day.closed &&
                day.openTime >= day.closeTime
        );

        if (invalidHours) {
            setError("Vrijeme zatvaranja mora biti nakon vremena otvaranja.");
            return;
        }

        setLoading(true);

        try {

            await onSave(
                hours.map((day) => ({
                    ...day,
                    openTime: day.closed ? null : day.openTime,
                    closeTime: day.closed ? null : day.closeTime
                }))
            );

            setSuccess("Radno vrijeme je spremljeno.");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                error.message ||
                "Spremanje radnog vremena nije uspjelo."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="salon-management-card">

            <h2>Radno vrijeme</h2>

            <form
                className="salon-management-form"
                onSubmit={handleSubmit}
            >

                {hours.map((day) => (

                    <div
                        className="opening-hours-row"
                        key={day.dayOfWeek}
                    >

                        <span className="opening-hours-day">
                            {days.find(
                                (item) => item.value === day.dayOfWeek
                            ).label}
                        </span>

                        <div className="opening-hours-times">

                            <input
                                type="time"
                                value={day.openTime}
                                aria-label="Vrijeme otvaranja"
                                disabled={day.closed || !isOwner || loading}
                                onChange={(e) => handleChange(
                                    day.dayOfWeek,
                                    "openTime",
                                    e.target.value
                                )}
                                required={!day.closed}
                            />

                            <span>–</span>

                            <input
                                type="time"
                                value={day.closeTime}
                                aria-label="Vrijeme zatvaranja"
                                disabled={day.closed || !isOwner || loading}
                                onChange={(e) => handleChange(
                                    day.dayOfWeek,
                                    "closeTime",
                                    e.target.value
                                )}
                                required={!day.closed}
                            />

                        </div>

                        <label className="opening-hours-closed">

                            <input
                                type="checkbox"
                                checked={day.closed}
                                disabled={!isOwner || loading}
                                onChange={(e) => handleChange(
                                    day.dayOfWeek,
                                    "closed",
                                    e.target.checked
                                )}
                            />

                            Zatvoreno

                        </label>

                    </div>

                ))}

                {error && (
                    <p className="salon-management-error">{error}</p>
                )}

                {success && (
                    <p className="salon-management-success">{success}</p>
                )}

                {isOwner && (
                    <PrimaryButton
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Spremanje..."
                            : "Spremi radno vrijeme"}
                    </PrimaryButton>
                )}

            </form>

        </section>
    );
}
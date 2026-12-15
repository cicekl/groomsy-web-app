export default function TimeSelection({
    times,
    selectedTime,
    onSelect,
    loading,
    ready
}) {

    if (!ready) {
        return (
            <p className="appointment-empty">
                Odaberite ljubimca, uslugu i datum.
            </p>
        );
    }

    if (loading) {
        return (
            <p className="appointment-empty">
                Učitavanje slobodnih termina...
            </p>
        );
    }

    if (times.length === 0) {
        return (
            <p className="appointment-empty">
                Nema slobodnih termina za odabrani datum.
            </p>
        );
    }

    return (
        <div className="appointment-times">

            {times.map((time) => (

                <button
                    type="button"
                    key={time}
                    className={`appointment-time ${
                        selectedTime === time
                            ? "selected"
                            : ""
                    }`}
                    onClick={() => onSelect(time)}
                >
                    {time.slice(0, 5)}
                </button>

            ))}

        </div>
    );
}
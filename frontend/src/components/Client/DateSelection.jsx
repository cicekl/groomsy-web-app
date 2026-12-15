export default function DateSelection({
    selectedDate,
    onSelect
}) {

    const dates = Array.from({ length: 7 }, (_, index) => {

        const date = new Date();

        date.setDate(date.getDate() + index);

        return date;
    });

    const formatDate = (date) => {

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    return (
        <div className="appointment-dates">

            {dates.map((date) => {

                const value = formatDate(date);

                return (
                    <button
                        type="button"
                        key={value}
                        className={`appointment-date ${
                            selectedDate === value
                                ? "selected"
                                : ""
                        }`}
                        onClick={() => onSelect(value)}
                    >

                        <span>
                            {date.toLocaleDateString("hr-HR", {
                                weekday: "short"
                            })}
                        </span>

                        <strong>{date.getDate()}</strong>

                        <span>
                            {date.toLocaleDateString("hr-HR", {
                                month: "short"
                            })}
                        </span>

                    </button>
                );
            })}

        </div>
    );
}
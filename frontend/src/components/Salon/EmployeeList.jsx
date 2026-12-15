import EmployeeCard from "./EmployeeCard";

export default function EmployeeList({
    employees,
    salon,
    onAddEmployee,
    onRemoveEmployee,
    isOwner,
    loading,
    error
}) {
    return (
        <section className="employees-section">

            <h2>Zaposlenici</h2>

            {salon && (
                <p className="employee-salon-name">
                    {salon.name}
                </p>
            )}

            {error && (
                <p className="salon-dashboard-error">
                    {error}
                </p>
            )}

            <div className="employees-list">

                {loading ? (

                    <div className="salon-dashboard-empty">
                        <p>Učitavanje zaposlenika...</p>
                    </div>

                ) : !salon ? (

                    <div className="salon-dashboard-empty">
                        <h3>Nema zaposlenika za prikaz</h3>
                        <p>Najprije odaberite salon.</p>
                    </div>

                ) : employees.length === 0 ? (

                    <div className="salon-dashboard-empty">
                        <h3>Nema dodanih zaposlenika</h3>

                        {isOwner && (
                            <p>Dodajte svojeg prvog zaposlenika.</p>
                        )}
                    </div>

                ) : (

                    employees.map((employee) => (

                        <EmployeeCard
                            key={employee.id}
                            employee={employee}
                            onRemove={onRemoveEmployee}
                            isOwner={isOwner}
                        />

                    ))

                )}

                {salon && isOwner && !loading && (
                    <button
                        type="button"
                        className="salon-add-button"
                        onClick={onAddEmployee}
                    >
                        + Dodaj zaposlenika
                    </button>
                )}

            </div>

        </section>
    );
}
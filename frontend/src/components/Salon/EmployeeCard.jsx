import SecondaryButton from "../buttons/SecondaryButton";

export default function EmployeeCard({
    employee,
    onRemove,
    isOwner
}) {
    return (
        <article className="employee-card">

            <div className="employee-info">

                <h3>
                    {employee.firstName} {employee.lastName}
                </h3>

                <p>{employee.email}</p>

            </div>

            {isOwner && (
                <SecondaryButton
                    onClick={() => onRemove(employee.id)}
                >
                    Ukloni
                </SecondaryButton>
            )}

        </article>
    );
}
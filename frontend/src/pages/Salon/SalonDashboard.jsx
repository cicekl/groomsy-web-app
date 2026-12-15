import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import DashboardHeader from "../../components/Client/DashboardHeader";
import SalonNavbar from "../../components/Salon/SalonNavbar";
import OwnerSalonList from "../../components/Salon/OwnerSalonList";
import EmployeeList from "../../components/Salon/EmployeeList";
import AddSalonModal from "../../components/Salon/AddSalonModal";
import AddEmployeeModal from "../../components/Salon/AddEmployeeModal";

import {
    getOwnerSalons,
    addSalon,
    getEmployeeSalon
} from "../../services/salonService";

import {
    getEmployees,
    addEmployee,
    deleteEmployee,
    getEmployeesByEmployeeId
} from "../../services/employeeService";

import "./SalonDashboard.css";

export default function SalonDashboard({ user }) {

    const navigate = useNavigate();

    const [salons, setSalons] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [selectedSalonId, setSelectedSalonId] = useState(null);

    const [showSalonModal, setShowSalonModal] = useState(false);
    const [showEmployeeModal, setShowEmployeeModal] = useState(false);

    const [loading, setLoading] = useState(true);
    const [employeesLoading, setEmployeesLoading] = useState(false);

    const [error, setError] = useState("");
    const [employeeError, setEmployeeError] = useState("");

    const isOwner = user.userRole === "SERVICE_PROVIDER";

    const selectedSalon = salons.find(
        (salon) => salon.id === selectedSalonId
    ) || salons[0] || null;

    const activeSalonId = selectedSalon?.id;

    useEffect(() => {

    let cancelled = false;

    const fetchSalons = async () => {

        setLoading(true);
        setError("");

        try {

            const data = isOwner
                ? await getOwnerSalons(user.id)
                : [await getEmployeeSalon(user.id)];

            if (!cancelled) {
                setSalons(data);

                if (data.length > 0) {
                    setSelectedSalonId(data[0].id);
                }
            }

        } catch {

            if (!cancelled) {
                setError("Dohvaćanje salona nije uspjelo.");
            }

        } finally {

            if (!cancelled) {
                setLoading(false);
            }
        }
    };

    fetchSalons();

    return () => {
        cancelled = true;
    };

}, [user.id, isOwner]);

    useEffect(() => {

        let cancelled = false;

        setEmployees([]);
        setEmployeeError("");

        if (!activeSalonId) {
            setEmployeesLoading(false);
            return;
        }

        const fetchEmployees = async () => {

            setEmployeesLoading(true);

            try {

                const data = isOwner
                ? await getEmployees(user.id, activeSalonId)
                : await getEmployeesByEmployeeId(user.id);

                if (!cancelled) {
                    setEmployees(data);
                }

            } catch (error) {

                if (!cancelled) {
                    setEmployeeError(
                        "Dohvaćanje zaposlenika nije uspjelo."
                    );
                }

            } finally {

                if (!cancelled) {
                    setEmployeesLoading(false);
                }
            }
        };

        fetchEmployees();

        return () => {
            cancelled = true;
        };

    }, [user.id, activeSalonId, isOwner]);

    const salonEmployees = employees.filter(
        (employee) => employee.salonId === activeSalonId
    );

    const handleManageSalon = (salonId) => {
        navigate(`/salon/management?salonId=${salonId}`);
    };

    const handleAddSalon = () => {
        setShowSalonModal(true);
    };

    const handleSaveSalon = async (salonData) => {

        const savedSalon = await addSalon(
            user.id,
            salonData
        );

        setSalons((previous) => [
            ...previous,
            savedSalon
        ]);

        setSelectedSalonId(savedSalon.id);
    };

    const handleAddEmployee = () => {

        if (selectedSalon && isOwner) {
            setShowEmployeeModal(true);
        }
    };

    const handleSaveEmployee = async (employeeData) => {

        const savedEmployee = await addEmployee(
            user.id,
            activeSalonId,
            employeeData
        );

        setEmployees((previous) => [
            ...previous,
            savedEmployee
        ]);
    };

    const handleRemoveEmployee = async (employeeId) => {

        const confirmed = window.confirm(
            "Jeste li sigurni da želite ukloniti zaposlenika?"
        );

        if (!confirmed) return;

        setEmployeeError("");

        try {

            await deleteEmployee(
                user.id,
                activeSalonId,
                employeeId
            );

            setEmployees((previous) =>
                previous.filter(
                    (employee) => employee.id !== employeeId
                )
            );

        } catch  {

            setEmployeeError(
                "Uklanjanje zaposlenika nije uspjelo."
            );
        }
    };

    return (
        <div className="salon-dashboard">

            <SalonNavbar />

            <main className="salon-dashboard-content">

                <DashboardHeader
                    label="UPRAVLJANJE POSLOVANJEM"
                    title={isOwner ? "Moji saloni" : "Moj salon"}
                    description={
                        isOwner
                            ? "Pregledajte svoje salone i upravljajte zaposlenicima."
                            : "Pregledajte podatke svojeg salona i popis zaposlenika."
                    }
                />

                {error && (
                    <p className="salon-dashboard-error">
                        {error}
                    </p>
                )}

                {loading ? (

                    <p className="salon-dashboard-loading">
                        Učitavanje salona...
                    </p>

                ) : (

                    <div className="salon-dashboard-grid">

                        <OwnerSalonList
                            salons={salons}
                            selectedSalon={activeSalonId}
                            onSelect={setSelectedSalonId}
                            onManage={handleManageSalon}
                            onAddSalon={handleAddSalon}
                            isOwner={isOwner}
                        />

                        <EmployeeList
                            employees={salonEmployees}
                            salon={selectedSalon}
                            onAddEmployee={handleAddEmployee}
                            onRemoveEmployee={handleRemoveEmployee}
                            isOwner={isOwner}
                            loading={employeesLoading}
                            error={employeeError}
                        />

                    </div>

                )}

            </main>

            {showSalonModal && (
                <AddSalonModal
                    onClose={() => setShowSalonModal(false)}
                    onSave={handleSaveSalon}
                />
            )}

            {showEmployeeModal && selectedSalon && isOwner && (
                <AddEmployeeModal
                    salon={selectedSalon}
                    onClose={() => setShowEmployeeModal(false)}
                    onSave={handleSaveEmployee}
                />
            )}

        </div>
    );
}
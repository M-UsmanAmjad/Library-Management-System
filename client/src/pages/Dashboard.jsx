import { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {

const [history, setHistory] = useState([]);

const role = localStorage.getItem("role");

useEffect(() => {

    const fetchData = async () => {

        try {

            const token = localStorage.getItem("token");

            const endpoint =
                role === "admin"
                    ? "/borrow"
                    : "/borrow/my";

            const response = await API.get(
                endpoint,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setHistory(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    fetchData();

}, [role]);

const totalBorrowings = history.length;

const returnedBooks = history.filter(
    (record) => record.returned
).length;

const activeBorrowings = history.filter(
    (record) => !record.returned
).length;

return (
    <div className="dashboard-container">

        <h1 className="dashboard-title">
            {role === "admin"
                ? "Admin Dashboard"
                : "Student Dashboard"}
        </h1>

        <div className="stats-container">

            <div className="stat-card">
                <h3>📚 Total Borrowings</h3>
                <h2>{totalBorrowings}</h2>
            </div>

            <div className="stat-card">
                <h3>🔄 Active Borrowings</h3>
                <h2>{activeBorrowings}</h2>
            </div>

            <div className="stat-card">
                <h3>✅ Returned Books</h3>
                <h2>{returnedBooks}</h2>
            </div>

        </div>

        <h2 className="section-title">
            {role === "admin"
                ? "Borrow History"
                : "My Borrowings"}
        </h2>

        {history.length === 0 ? (
            <p>No records found.</p>
        ) : (
            history.map((record) => (

                <div
                    key={record._id}
                    className="record-card"
                >

                    <h3 className="book-title">
                        📖 {record.bookId?.title}
                    </h3>

                    {role === "admin" && (
                        <>
                            <p>
                                👤 Borrowed By:
                                {" "}
                                {record.userId?.name}
                            </p>

                            <p>
                                ✉️ Email:
                                {" "}
                                {record.userId?.email}
                            </p>
                        </>
                    )}

                    <p>
                        📅 Due Date:
                        {" "}
                        {new Date(
                            record.dueDate
                        ).toLocaleDateString()}
                    </p>

                    <p>
                        Status:
                        {" "}
                        <span
                            className={
                                record.returned
                                    ? "status-returned"
                                    : "status-borrowed"
                            }
                        >
                            {record.returned
                                ? "Returned"
                                : "Borrowed"}
                        </span>
                    </p>

                </div>

            ))
        )}

    </div>
);

}

export default Dashboard;

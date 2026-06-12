import { useEffect, useState } from "react";
import API from "../services/api";

function MyBorrowings() {

    const [borrowings, setBorrowings] = useState([]);

    useEffect(() => {
        fetchBorrowings();
    }, []);

    const fetchBorrowings = async () => {
        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/borrow/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBorrowings(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    const returnBook = async (borrowId) => {
        try {

            const token = localStorage.getItem("token");

            await API.put(
                `/borrow/${borrowId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Book Returned Successfully");

            fetchBorrowings();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Return Failed"
            );

        }
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>My Borrowings</h1>

            {borrowings.length === 0 ? (
                <p>No books borrowed yet.</p>
            ) : (
                borrowings.map((item) => (

                    <div
                        key={item._id}
                        style={{
                            border: "1px solid #ddd",
                            padding: "15px",
                            marginBottom: "15px",
                            borderRadius: "10px"
                        }}
                    >
                        <h3>
                            {item.bookId?.title}
                        </h3>

                        <p>
                            Author:
                            {" "}
                            {item.bookId?.author}
                        </p>

                        <p>
                            Category:
                            {" "}
                            {item.bookId?.category}
                        </p>

                        <p>
                            Due Date:
                            {" "}
                            {new Date(
                                item.dueDate
                            ).toLocaleDateString()}
                        </p>

                        <p>
                            Status:
                            {" "}
                            {item.returned
                                ? "Returned"
                                : "Borrowed"}
                        </p>

                        {!item.returned && (
                            <button
                                onClick={() =>
                                    returnBook(item._id)
                                }
                            >
                                Return Book
                            </button>
                        )}
                    </div>

                ))
            )}

        </div>
    );
}

export default MyBorrowings;
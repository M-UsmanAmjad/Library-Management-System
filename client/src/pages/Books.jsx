import { useEffect, useState } from "react";
import API from "../services/api";

function Books() {

    const [books, setBooks] = useState([]);

    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await API.get("/books");
            setBooks(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const borrowBook = async (bookId) => {
        try {

            const response = await API.post(
                "/borrow",
                {
                    bookId,
                    dueDate: "2026-06-15"
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            fetchBooks();

        } catch (error) {
            alert(error.response?.data?.message || "Error borrowing book");
        }
    };

    return (
        <div>
            <h1>Books</h1>

            {books.map((book) => (
                <div
                    key={book._id}
                    style={{
                        border: "1px solid black",
                        margin: "10px",
                        padding: "10px"
                    }}
                >
                    <h3>{book.title}</h3>
                    <p>Author: {book.author}</p>
                    <p>Category: {book.category}</p>
                    <p>Available: {book.availableCopies}</p>

                    {role === "student" && (
                        <button
                            onClick={() => borrowBook(book._id)}
                            style={{
                                backgroundColor: "green",
                                color: "white",
                                padding: "8px 12px",
                                border: "none",
                                cursor: "pointer"
                            }}
                        >
                            Borrow Book
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default Books;
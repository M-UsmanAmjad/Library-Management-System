import { useEffect, useState } from "react";
import API from "../services/api";

function ManageBooks() {
    const [bookData, setBookData] = useState({
        title: "",
        author: "",
        isbn: "",
        category: "",
        totalCopies: "",
        availableCopies: ""
    });

    const [message, setMessage] = useState("");
    const [books, setBooks] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});

    const handleChange = (e) => {
        setBookData({
            ...bookData,
            [e.target.name]: e.target.value
        });
    };

    const handleEditChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/books",
                bookData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
                `Book "${response.data.title}" added successfully!`
            );

            setBookData({
                title: "",
                author: "",
                isbn: "",
                category: "",
                totalCopies: "",
                availableCopies: ""
            });

            fetchBooks();

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Error adding book"
            );
        }
    };

    const fetchBooks = async () => {
        try {
            const response = await API.get("/books");
            setBooks(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const deleteBook = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this book?");
    
    if (!confirmed) return;

    try {
        const token = localStorage.getItem("token");

        await API.delete(`/books/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setMessage("Book Deleted Successfully");

        fetchBooks();

    } catch (error) {
        setMessage(error.response?.data?.message);
    }
};

    const startEdit = (book) => {
        setEditingId(book._id);
        setEditData(book);
    };

    const updateBook = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await API.put(
                `/books/${id}`,
                editData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Book Updated Successfully");
            setEditingId(null);
            setEditData({});
            fetchBooks();

        } catch (error) {
            setMessage(error.response?.data?.message);
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditData({});
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    return (
        <div>
            <h1>Manage Books</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={bookData.title}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <input
                    type="text"
                    name="author"
                    placeholder="Author"
                    value={bookData.author}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <input
                    type="text"
                    name="isbn"
                    placeholder="ISBN"
                    value={bookData.isbn}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={bookData.category}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <input
                    type="number"
                    name="totalCopies"
                    placeholder="Total Copies"
                    value={bookData.totalCopies}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <input
                    type="number"
                    name="availableCopies"
                    placeholder="Available Copies"
                    value={bookData.availableCopies}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <button type="submit">Add Book</button>
            </form>

            <p>{message}</p>

            <h2>All Books</h2>

            {books.map((book) => (
                <div
                    key={book._id}
                    style={{
                        border: "1px solid gray",
                        margin: "10px",
                        padding: "10px"
                    }}
                >
                    {editingId === book._id ? (
                        <div>
                            <h3>Editing: {book.title}</h3>
                            <input
                                type="text"
                                name="title"
                                value={editData.title}
                                onChange={handleEditChange}
                            />
                            <br /><br />

                            <input
                                type="text"
                                name="author"
                                value={editData.author}
                                onChange={handleEditChange}
                            />
                            <br /><br />

                            <input
                                type="text"
                                name="category"
                                value={editData.category}
                                onChange={handleEditChange}
                            />
                            <br /><br />

                            <input
                                type="number"
                                name="totalCopies"
                                value={editData.totalCopies}
                                onChange={handleEditChange}
                            />
                            <br /><br />

                            <input
                                type="number"
                                name="availableCopies"
                                value={editData.availableCopies}
                                onChange={handleEditChange}
                            />
                            <br /><br />

                            <button
                                onClick={() => updateBook(book._id)}
                                style={{
                                    backgroundColor: "green",
                                    color: "white",
                                    padding: "8px 15px",
                                    border: "none",
                                    cursor: "pointer",
                                    marginRight: "10px"
                                }}
                            >
                                Save
                            </button>

                            <button
                                onClick={cancelEdit}
                                style={{
                                    backgroundColor: "gray",
                                    color: "white",
                                    padding: "8px 15px",
                                    border: "none",
                                    cursor: "pointer"
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    ) : (
                        <div>
                            <h3>{book.title}</h3>
                            <p>Author: {book.author}</p>
                            <p>Category: {book.category}</p>
                            <p>Available: {book.availableCopies}</p>

                            <button
                                onClick={() => startEdit(book)}
                                style={{
                                    backgroundColor: "blue",
                                    color: "white",
                                    padding: "8px 15px",
                                    border: "none",
                                    cursor: "pointer",
                                    marginRight: "10px"
                                }}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => deleteBook(book._id)}
                                style={{
                                    backgroundColor: "red",
                                    color: "white",
                                    padding: "8px 15px",
                                    border: "none",
                                    cursor: "pointer"
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default ManageBooks;
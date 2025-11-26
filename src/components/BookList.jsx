import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function BookList() {
    const [books, setBooks] = useState([]);
    const [title, setTitle] = useState("");
    // const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const API = process.env.REACT_APP_API_URL;

    const loadBooks = async () => {
        try {
            const res = await axios.get(`${API}/readAllProducts`)
            setBooks(res.data);
            console.log(res.data);

        } catch (err) {
            console.log(err);

        }

    };

    useEffect(() => { loadBooks(); }, []);

    const deleteBook = async (id) => {
        await axios.delete(`${API}/deleteProduct/${id}`);
        loadBooks();
    };

    //     const handleSearch = async (e) => {
    //     const value = e.target.value;
    //     setSearch(value);

    //     if (value.trim() === "") {
    //         loadBooks();
    //         return;
    //     }

    //     try {
    //         const res = await axios.post(`${API}/readProduct`, { title: value });
    //         setBooks(res.data);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };


    const handleSearch = async () => {
        try {
            const res = await axios.post(`${API}/readProduct`, { title: title });
            setBooks(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    const clearSearch = () =>{
        setTitle("");
        loadBooks();

    }

    return (
        <div className="container mt-4">
            <h2>Book List</h2>

            {/* <input
                className="form-control mb-3"
                placeholder="Search by title..."
                value={search}
                onChange={handleSearch}
            /> */}


            <button className="btn btn-primary mb-3" onClick={() => navigate("/add")}>
                Add New Book
            </button>

            <div className="d-flex mb-3">
                <input type="text" className="form-control w-25" value={title} placeholder="Search" onChange={e=>setTitle(e.target.value)} />
                <button className="btn btn-info ms-2" onClick={handleSearch}>Search</button>
                <button className="btn btn-secondary ms-2" onClick={clearSearch}>Clear</button>
            </div>

            <div className="d-flex align-items-center">
                <table className="table text-center table-bordered">
                    <thead>
                        <tr>
                            <th>Image</th><th>Title</th><th>Author</th><th>Price</th><th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {books.map(b => (
                            <tr key={b._id}>
                                <td className="text-center align-middle">
                                    {b.image ? (
                                        <img src={b.image} className="mx-auto d-block rounded" width={100} height={100} />
                                    ) : (
                                        "No Image"
                                    )}
                                </td>
                                <td className="text-center align-middle">{b.title}</td>
                                <td className="text-center align-middle">{b.author}</td>

                                <td className="text-center align-middle">{b.price}</td>
                                <td className="text-center align-middle">
                                    <button className="btn btn-warning me-2"
                                        onClick={() => navigate(`/edit/${b._id}`)}>
                                        Edit
                                    </button>

                                    <button className="btn btn-danger"
                                        onClick={() => deleteBook(b._id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

        </div>
    );
}

export default BookList;

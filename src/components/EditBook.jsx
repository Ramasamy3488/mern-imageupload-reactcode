import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", author: "", price: "", image: "" });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);   // For new image preview

  const API = process.env.REACT_APP_API_URL;

  const loadBook = async () => {
    try {
      const res = await axios.get(`${API}/readProduct/${id}`);
      setForm(res.data.product || res.data);
      console.log(form);
      
      setPreview(res.data.product?.image || res.data.image);      // Existing image preview
    } catch (err) {
      console.error("Failed to load product:", err.response?.data || err.message);
    }
  };

  useEffect(() => { loadBook(); }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Preview when new file selected
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("author", form.author);
      formData.append("price", form.price);
      if (image) formData.append("image", image);

      await axios.put(`${API}/updateProduct/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/");
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Book</h2>

      {/* Image preview (new or old) */}
      {preview && (
        <img
          src={preview.startsWith("blob") ? preview : preview.startsWith("http") ? preview : `${API}/uploads/${preview}`}
          alt="Preview"
          width="150"
          className="rounded mb-3 d-block"
        />
      )}

      <input
        className="form-control mb-3"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
      />
      <input
        className="form-control mb-3"
        name="author"
        value={form.author}
        onChange={handleChange}
        placeholder="Author"
      />
      <input
        className="form-control mb-3"
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
      />

      <input
        type="file"
        className="form-control mb-3"
        onChange={handleImageChange}
      />

      <button className="btn btn-primary" onClick={handleUpdate}>Update</button>
      <button className="btn btn-secondary ms-2" onClick={() => navigate("/")}>Cancel</button>
    </div>
  );
}

export default EditBook;

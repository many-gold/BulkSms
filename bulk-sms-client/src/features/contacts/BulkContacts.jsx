import { useState } from "react";
import api from "../../services/api";

const BulkContacts = () => {
  const [file, setFile] = useState(null);

  const upload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    await api.post("/contacts/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    alert("Upload completed");
  };

  return (
    <div className="container">
      <h3>Upload Contacts</h3>

      <input
        type="file"
        className="form-control mb-3"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button className="btn btn-primary" onClick={upload}>
        Upload Excel
      </button>
    </div>
  );
};

export default BulkContacts;

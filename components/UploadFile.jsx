import API from "../services/api";
import { useState } from "react";

export default function UploadFile({ onUpload }) {
  const [file, setFile] = useState(null);

  const upload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await API.post("/upload_file", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    onUpload(res.data.file_url);
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={upload}>Upload</button>
    </div>
  );
}
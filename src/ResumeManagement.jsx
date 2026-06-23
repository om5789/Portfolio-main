import axios from "axios";

function ResumeManagement() {

  const uploadResume = async (e) => {
    const file = e.target.files[0];

    const formData = new FormData();

    formData.append("resume", file);

    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/resume/upload",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Resume Uploaded");
  };

  return (
    <div>
      <h2>Resume Management</h2>

      <input
        type="file"
        onChange={uploadResume}
      />
    </div>
  );
}

export default ResumeManagement;
import axios from "axios";

export const uploadPrescription = async (formData) => {
  const res = await axios.post(
    "http://localhost:5000/prescription/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};
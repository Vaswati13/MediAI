import axios from "axios";

export const uploadPrescription = async (formData) => {
  const res = await axios.post(
  `${import.meta.env.VITE_API_URL}/prescription/upload`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};
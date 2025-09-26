import axios from "axios";

const API_URL = "http://127.0.0.1:5000"; // Replace with your backend server

export default {
  verifyIncident: async (imageBase64, text) => {
    try {
      const res = await axios.post(`${API_URL}/verify`, {
        image: imageBase64,
        text: text,
      });
      return res.data;
    } catch (err) {
      console.error("API Error:", err.message);
      return { image_authenticity: "Error", text_match: "Error" };
    }
  },
};

import axios from "axios";

const API_KEY = "pub_131074d4f13147a684bab7e52cbd6017"; // Replace with your actual key later
const BASE_URL = "https://newsdata.io/api/1/news";

export async function getIndianNews(category = "top") {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        country: "in", 
        language: "hi",
        category,
      },
    });
    return response.data.results || [];
  } catch (err) {
    console.error("Error fetching news:", err);
    return [];
  }
}

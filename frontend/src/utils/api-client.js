import axios from "axios";
export default axios.create({
  baseURL: "http://localhost:5005/api", // Adjust the base URL as needed
  // baseURL: "https://cartwish-k8yo.onrender.com/api", // Adjust the base URL as needed
});

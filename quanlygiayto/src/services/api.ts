import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
});

api.interceptors.request.use((config) => {
  const url = (config.url || "").toString();
  const skip = url.includes("/auth/login") || url.includes("/auth/register");
  if (!skip) {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers ?? {};
      (config.headers as any).Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err?.config?.url || "";
    // 👇 Không log lỗi khi gọi /auth/me (chưa đăng nhập sẽ 401 là bình thường)
    const silence = url.includes("/auth/me") || url.includes("/auth/login");
    if (!silence) console.error("[API ERROR]", err?.response?.status, err?.response?.data);
    return Promise.reject(err);
  }
);

export default api;

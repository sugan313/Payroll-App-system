import axios from "axios";

export const createPayrollProfile = (data) => {
  const token = localStorage.getItem("token");

  return axios.post("http://localhost:5000/api/payroll-profile", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

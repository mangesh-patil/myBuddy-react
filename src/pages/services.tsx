import axios from "axios";

const basepath = "http://localhost:8080/";
const register = async (user: any) => {
  return axios
    .post(`${basepath}postRegistration`, user)
    .then((res) => {
      return res.data;
    })
    .catch((exc) => {
      throw exc;
    });
};

const login = async (loginI: any) => {
  return axios
    .post(`${basepath}login`, loginI)
    .then((res) => {
      return res.data;
    })
    .catch((exc) => {
      throw exc;
    });
};

export { register, login };

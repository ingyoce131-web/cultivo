import axios from "axios"
const conexion = axios.create({baseURL: "http://192.168.0.127:8000/api/",});
//const conexion = axios.create({baseURL: "http://localhost:8000/api/",});
export default conexion

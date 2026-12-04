import React, { useState } from "react";
import { useNavigate , Link} from 'react-router-dom';
import conexion from "../api/api";

export default function Registro(){
    const navigate = useNavigate();
    const [FormData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        rol:'productor'
    });
    const [mensaje, sentMensaje]= useState({tipo: '',texto:''});
    const [cargando, setCargando]= useState(false);

    const handleChange = (e) =>{
        setFormData({
            ...FormData, [e.target.name]: e.target.value
        });
    };

    const handleSubmint = async (e) => {
        e.preventDefault();
        setCargando(true);
        sentMensaje({tipo:'', texto:''});
        try{
            await conexion.post('auth/registro/',FormData);
            sentMensaje({
                tipo: 'seccess', texto: '¡Usuario resgistrado con éxito! Redirigiendo al inicio de sesión...'
            });
            setTimeout(() =>{
                navigate('/login');
            },2000);
        }catch (error){
            console.error('Error en el Registro:', error);
            sentMensaje({
                tipo: 'danger', texto: error.response?.data?.error || 'Error al registrar el usuario, Conecte a los cecytos.'
            });
        }finally{
            setCargando(false);
        }
    };

    return(
        <div className="cotainer my-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    <div className="card shadow-sm border-0 rounded-3">
                        <div className="card-body p-4">
                            <div className="text-center mb-4">
                                <span className="fs-1">🪴</span>
                                <h3 className="fw-bold text-success mt-2">Registro de Usuario</h3>
                                <p className="text-muted small">Crear una cuenta para gestionar tu cultivo vertical</p>
                            </div>
                            {mensaje.texto && (
                                <div className={`alert alert-${mensaje.tipo} py-2`}role="alert">
                                    {mensaje.texto}
                                    </div>
                            )}
                            <form onSubmit={handleSubmint}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Nombre Completo</label>
                                    <input type="text" className="form-control" name="username" value={FormData.username} onChange={handleChange} placeholder="Ej.Juan Pérez" required/>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-semibol">Correo Electronico</label>
                                    <input type="email" className="form-control" name="email" value={FormData.email} onChange={handleChange} placeholder="correo@ejemplo.com" required/>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-semibol">Contreseña</label>
                                    <input type="password" className="form-control" name="password" value={FormData.password} onChange={handleChange} placeholder="******" required/>
                                </div>
                                <button type="submin" className="btn btn-success w-100 fw-bold py-2 " disabled={cargando}>
                                    {cargando && (
                                        <span className="spiner-border spiner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    )}
                                    {cargando ? 'Registrando...' : 'Crear Cuenta'}
                                </button>
                            </form>
                            <hr className="my-4 text-muted" />
                            <div className="text-ceneter small">
                                ¿Ya tienes una cuenta registrada{' '}
                                <Link to='/login' className="text-success fw-bold text-decoration-none">
                                    Inicia Sesion aqui
                                </Link>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
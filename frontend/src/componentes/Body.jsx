import React from "react";

export default function Body(){
    return(
        <main>
            <section className="bg-dark text-white text-center py-5 position-relative" style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.75),rgba(0,0,0,0.75)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0av_2tOFJ4Zdoiwdtj7khjro1HGMcoOpGju4pW5A8yg&s=10')",
        backgroundSize:'cover', backgroundPosition: 'center'
            }}>
                <div className="container py-5">
                    <h1 className="display-4 fw-bold">Innovación Agrícola en Cultivos Verticales</h1>
                    <p className="lead mx-auto text light" style={{maxWhidth: "800px"}}>
                        Digitalización y centralización del control de riego, consumo hidrico y seguimento agronómico para los productores de Santiago Casandejé.
                    </p> 
                </div>
            </section>
            <section className="container my-5">
                <h2 className="text-center mb-4 text-dark fw-bold">Módulos del Sistema Web</h2>
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-seccess fw-bold"> 💧 Control de Riego y Agua</h5>
                                <p className="card-text text-muted">
                                    Registro manual del consumo hídrico por cada ciclo de riego, garantizando el ahorro del recurso.
                                </p>
                            </div>
                        </div>
                    </div>
                
                <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-seccess fw-bold">🌱 Siembra y Cosecha</h5>
                                <p className="card-text text-muted">
                                    Caledarización precisa de las fechas clave de la germinación hasta la recolección de las plantas.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-seccess fw-bold">  📉 Seguimiento de crecimiento</h5>
                                <p className="card-text text-muted">
                                    Historial de salud, altura promedio y bitácora de anomalías durante el ciclo vegetativo.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="p-4 mt-5 rounded-3 bg-light border border-success border-opacity-25">
                    <h4 className="text-success fw-bold"> Impacto Social en Santiago Casandejé</h4>
                    <p className="mb-0 text-secundary">
                        Ecosistema remplaza las bitacoras manuales por una plataforma accesible y confiable para que familias y productores locales tomen decisiones oprtunas.
                    </p>
                </div>
            </section>
        </main>
    );
}
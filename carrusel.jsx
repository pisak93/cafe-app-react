function Carrusel(){
    return(
         <div className="carrusel">
            <div className="carrusel-cont">
                <div className="carrusel-wrapper">
                    <div className="carrusel-item">
                        <div className="carrusel-imagen"><img src="img/imagen-carrusel.jpg" alt="" /></div>
                        <div className="carrusel-info">
                            <h4>Conoce nuestra nueva sede</h4>
                            <p>Ven y visítanos en nuestro nuevo local, ubicado en Chapinero</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="marcadores">
                <div className="marcador activo"></div>
                <div className="marcador"></div>
                <div className="marcador"></div>
                <div className="marcador"></div>
            </div>
        </div>
    )
}

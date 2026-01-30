function Producto({nombre,precio,complemento,imagen,id}){
    return(
          <div id={id} className="producto">
             <div className="agregar">+</div>
                    <div className="imagen-producto">
                        <img src={imagen} alt="" />
                    </div>
                    <div className="info-producto">
                        <p className="nombre">{nombre}</p>
                        <p className="precio">{precio}</p>
                        <p className="unidad">{complemento}</p>
                    </div>
        </div>
    )
}
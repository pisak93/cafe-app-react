
var data =[
{
    "id":"001",
    "nombre":"Café tostado Altomayo molido 450g",
    "precio":10000,
    "complemento":"$100/g",
    "imagen":"img/bolsa.jpg"
},
{
    "id":"002",
    "nombre":"Café tostado Huila molido 450g",
    "precio":250000,
    "complemento":"$100/g",
    "imagen":"img/bolsa.jpg"
},
{
    "id":"003",
    "nombre":"Café tostado Quindío molido 450g",
    "precio":26000,
    "complemento":"$100/g",
    "imagen":"img/bolsa.jpg"
},
{
    "id":"004",
    "nombre":"Café tostado Tolima molido 450g",
    "precio":18000,
    "complemento":"$100/g",
    "imagen":"img/bolsa.jpg"
}

];
function Promociones(props){



    return(
        <div className="promociones">
              
            <h3>Promociones</h3>
        <div className="productos">
          
            <div className="productos-wrapper">


                
            {props.children}
            </div>
        </div>
          </div>

    )

}
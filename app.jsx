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


var dataPrensas =[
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

function App() {
 
    
   const elementos = data.map(
    
    function(producto){

return <Producto key={producto.id}  id={producto.id} nombre={producto.nombre} precio={producto.precio} complemento={producto.complemento} imagen={producto.imagen}
/>


    });

       const elementosMetodos = data.map(
    
    function(producto){

return <Metodo key={producto.id}  id={producto.id} nombre={producto.nombre} precio={producto.precio} complemento={producto.complemento} imagen={producto.imagen}
/>


    });

    
    return (
        <div>
           <Menu />
            <Carrusel />

            <Promociones>
                <h2>Promociones</h2>
              {elementos}
            </Promociones>

            <Promociones>
                <h2>Métodos</h2>
              {elementosMetodos}
            </Promociones>
        </div>
    );
}

   const app = document.getElementById('app');
        const root = ReactDOM.createRoot(app);
        root.render(
                <App />
        );
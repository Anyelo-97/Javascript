document.addEventListener('DOMContentLoaded', () =>{
    const form = document.getElementById('add');
    const boton = document.getElementById('bt-add');

    boton.disabled = true;

    form.addEventListener('input', () =>{
        boton.disabled = !form.checkValidity();
    });

    form.addEventListener("submit", function(e){
        e.preventDefault();

        //FormData -> Es una interfaz que proporciona una manera fácil de construir un conjunto
        //de pares clave/valor representando los campos de un formulario y sus valores, 
        //que luego pueden ser enviados utilizando el método XMLHttpRequest.send() 
        //o el método fetch().
        const data = new FormData(e.target);

        // Value -> datos ingresados por el usuario
        // Key -> atributo name del input
        // forEach -> Recorre cada par clave/valor del objeto FormData y ejecuta la función proporcionada para cada uno de ellos.
        // En este caso, la función proporcionada es una función de flecha que toma dos parámetros: value y key.
        // Dentro de la función, se utiliza console.log() para imprimir en la consola una cadena formateada 
        // que muestra la clave (key) y el valor (value) de cada par clave/valor del objeto FormData.
        data.forEach((value, key) =>{
            console.log(`${key}: ${value}`);
        });

        // Object.fromEntries() -> Es un método que transforma una lista de pares clave-valor 
        // en un objeto.
        // En este caso, se está utilizando para convertir el objeto FormData (que es una lista 
        // de pares clave-valor) en un objeto JavaScript común, donde cada clave corresponde al 
        // atributo name de los campos del formulario y cada valor corresponde a los datos 
        // ingresados por el usuario.
        const datos = Object.fromEntries(data);

        const datosPrevios = localStorage.getItem('datosCampers');

        // JSON.parse() -> Es un método que analiza una cadena de texto como JSON, transformándola 
        // en un objeto JavaScript.
        // En este caso, se está utilizando para convertir la cadena de texto almacenada en 
        // localStorage bajo la clave 'datosCampers' en un array de objetos JavaScript. Si no 
        // hay datos previos almacenados, se inicializa como un array vacío.
        let arrayDatos = datosPrevios ? JSON.parse(datosPrevios) : [];
        
        // push() -> Es un método que agrega uno o más elementos al final de un array y 
        // devuelve la nueva longitud del array.
        arrayDatos.push(datos);

        // JSON.stringify() -> Es un método que convierte un valor de JavaScript en una 
        // cadena de texto JSON.
        // En este caso, se está utilizando para convertir el array de objetos JavaScript (arrayDatos) 
        // en una cadena de texto JSON, que luego se almacena en localStorage bajo la clave 
        // 'datosCampers'.
        localStorage.setItem('datosCampers', JSON.stringify(arrayDatos));

        console.log(arrayDatos)

        for (let i = 0; i<arrayDatos.length; i++ ){
            console.log(arrayDatos[i]);
        }
        form.reset();
    });

    boton.addEventListener('click', function(){
        setTimeout(function(){
            alert("Puedes visualizar los datos en la consola");
        }, 500);
    });

});

document.addEventListener('DOMContentLoaded', () =>{
    const form = document.getElementById('add');
    const boton = document.getElementById('bt-add');

    boton.disabled = true;

    form.addEventListener('input', () =>{
        boton.disabled = !form.checkValidity();
    });

    form.addEventListener("submit", function(e){
        e.preventDefault();

        const data = new FormData(e.target);

        // Value -> datos ingresados por el usuario
        // Key -> atributo name del input
        data.forEach((value, key) =>{
            console.log(`${key}: ${value}`);
        });

        const datos = Object.fromEntries(data);

        const datosPrevios = localStorage.getItem('datosCampers');
        let arrayDatos = datosPrevios ? JSON.parse(datosPrevios) : [];

        arrayDatos.push(datos);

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

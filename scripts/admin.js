document.addEventListener("DOMContentLoaded", () => {
    const tabla = document.getElementById("tabla-campers"); 

    const datosGuardados = localStorage.getItem("datosCampers");
    if (!datosGuardados) {
        tabla.innerHTML = "<p>No hay datos registrados</p>";
        return;
    }
    // JSON.parse() -> Es un método que analiza una cadena de texto como JSON, transformándola en un objeto JavaScript.
    // En este caso, se está utilizando para convertir la cadena de texto almacenada en 
    // localStorage bajo la clave 'datosCampers' en un array de objetos JavaScript, donde cada 
    // objeto representa un camper con sus respectivos campos y valores.
    const campers = JSON.parse(datosGuardados);

    // Recorre cada objeto camper en el array campers utilizando el método forEach(). 
    // Para cada camper, se crea un nuevo elemento div que representa una fila de la tabla y 
    // se le asigna la clase "table-content".
    campers.forEach((camper) => {
        const fila = document.createElement("div");
        fila.classList.add("table-content");

        // Mapeo de campos según el formulario
        const campos = [
            "id",
            "name",
            "last_name",
            "address",
            "attendant",
            "phone_number",
            "state",
            "income",
            "risk"
        ];

        campos.forEach(campo => {
            const celda = document.createElement("a");
            
            // El contenido de cada celda se establece utilizando el valor correspondiente del 
            // objeto camper para el campo actual.
            celda.textContent = camper[campo];
            fila.appendChild(celda);
        });

        // Finalmente, la fila completa se agrega a la tabla en el DOM 
        // utilizando el método appendChild().
        tabla.appendChild(fila);
    });
});

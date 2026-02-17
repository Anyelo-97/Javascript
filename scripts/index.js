
// El evento DOMContentLoaded se dispara cuando el documento HTML ha sido completamente cargado y parseado, sin esperar a que se carguen las hojas de estilo, imágenes y subframes. 
// Esto es útil para asegurarse de que el código JavaScript que manipula el DOM se ejecute solo después de que el DOM esté listo.
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('main');
    const boton = document.getElementById('bt');
    const rol = document.getElementById('rol');

    boton.disabled = true;

    form.addEventListener('input', () => {
        boton.disabled = !form.checkValidity();
    });

    form.addEventListener("submit", function(e) {
        //Evita que se recarge la pagina
        e.preventDefault();


        //True -> si todos los campos cumplen (required, type, minlenght)
        //False -> si falta cualquier campo por validar los requisitos
        if (!form.checkValidity()) return;

        //Objeto -> Clave: valor
        const rutas = {
            camper: '/pages/camper.html',
            trainer: '/pages/trainer.html',
            coordinador: '/pages/admin.html'
        };

        console.log("Hello");

        setTimeout(() => {
            //Accede al objeto -> camper./pages/camper.html. etc
            window.location.href = rutas[rol.value];
        }, 3000);
    });
});


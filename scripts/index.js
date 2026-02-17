


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('main');
    const boton = document.getElementById('bt');
    const rol = document.getElementById('rol');

    boton.disabled = true;

    form.addEventListener('input', () => {
        boton.disabled = !form.checkValidity();
    });

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        if (!form.checkValidity()) return;

        const rutas = {
            camper: '/pages/camper.html',
            trainer: '/pages/trainer.html',
            coordinador: '/pages/admin.html'
        };

        console.log("Hello");

        setTimeout(() => {
            window.location.href = rutas[rol.value];
        }, 3000);
    });
});


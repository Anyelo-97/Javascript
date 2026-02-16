


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('main');
    const boton = document.getElementById('bt');

    boton.disabled = true;

    form.addEventListener('input', () => {

        boton.disabled = !form.checkValidity();
    });

    form.addEventListener("submit", function(e) {
        e.preventDefault(); 
        
    });
    

    boton.addEventListener("click", function(){
        console.log("Hello");
        setTimeout(function(){
            window.location.replace('/pages/admin.html');
        }, 3000);
        
    });
});

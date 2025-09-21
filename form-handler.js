
import { proyectos, guardarProyectos }from './proyects.js';
//rutas absolutas
//forma local no uso  ./
//ruta defenida./...

//esperar a que el DOM este completamente cargado para ejecutar el script
document.addEventListener('DOMContentLoaded', function(){
    //obtenemos el formulario y el contenedor para el mensaje de respuesta
    const form=document.getElementById('formularioProyecto');
    const responseContainer = document.getElementById('response-message');
    
    //añade un event Listener para cuando el Formulario sea enviado
    form.addEventListener('submit', function(event){
        //previene la accion por defecto del formulario (recargar la pagina )
        event.preventDefault();

        //1. recolectamos datos del formulario
        const formData = new FormData(form);
        const ProyectoData = Object.fromEntries(formData.entries());
        
       
        // Asegurarse de que el valor del chechboc se maneje correctamente
        ProyectoData.activo =form.querySelector('#proyectoActivo').checked;

        //2. Añadimos el nuevo proyecto al arreglo.
         proyectos.push(ProyectoData);

         //3. guardamos el arreglo actualizado en LocalStorage.
         guardarProyectos();
        
        
        
        console.log("Nuevo Proyecto agregado:", ProyectoData);
        console.log("Arreglo de proyectos Actualizado:", proyectos);

        // 4. Mostramos un mensaje de exito y limpiamos el formulario
        responseContainer.innerHTML= `
        <div class="alert alert-success" role="alert">
        proyecto registro con exito!
        </div>`;
        form.reset();

          // Opcional: Limpiar el mensaje después de unos segundos

        setTimeout(() => {

            responseMessage.innerHTML = '';

        }, 3000);
        
    });

});
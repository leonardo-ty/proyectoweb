//1. definir los datos de los proyectos
// un areglo de objetos
//(id, titulo, descripcion.....)
export let proyectos = [
     {
       id:"landing-page",
       titulo:"proyecto 1:Landing page",
       Description:"Una pagina de aterrizaje reponsive para un producto ficticio. Deserrollada com HTML5 y CSS3.",
       image:"imagen/landingpage.png",
       enlace:"#"
     },

     {
       id:"clon-blog",
       titulo:"proyecto 2:clon blog",
       Description:"Una pagina de aterrizaje reponsive para un producto ficticio. Deserrollada com HTML5 y CSS3.",
       image:"imagen/landingpage.png",
       enlace:"#"
     },
     {
       id:"tienda-online",
       titulo:"proyecto 3:Tienda Online",
       Description:"Una pagina de aterrizaje reponsive para un producto ficticio. Deserrollada com HTML5 y CSS3.",
       image:"imagen/landingpage.png",
       enlace:"#"
     },
 ]

//2 funcion para obtener los parametros de la URL
//esto nos permite saber que proyecto el usuario quiere ver

// Cargar proyectos desde LocalStorage si existen
if (localStorage.getItem('proyectos')){
  proyectos = JSON.parse(localStorage.getItem('proyectos'));
}
//Funcion para guardar proyectos en LocalStorage
export function guardarProyectos(){
  localStorage.setItem('proyectos', JSON.stringify(proyectos));
}
//El resto del codigo se encarga de mostrar los detalles de un proyectos  especifico.
document.addEventListener('DOMContentLoaded', function() {

//Funcion para obtener los parametros de la URL 
function obtenerParametroURL(nombre){
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nombre);
}


const proyectoId = obtenerParametroURL('id');
if(document.getElementById('detalles-proyecto') && proyectoId){
const proyectoActual = proyecto.find(proyecto => proyecto.id === proyectoId);

//5. verificar si se ecuentra el proyecto
if(proyectoActual){
  const projectDetalleContainer = document.getElementById('detalles-proyecto');
  //Actualizamos el titulo de la pestaña del navegador 
  document.getElementById('proyect-title').textContent = proyectoActual.titulo;
  // creamos el codigo html con un templete string de javascript 
  projectDetalleContainer.innerHTML = `
  <div class="card shadow-sm">
   <img src="${proyectoActual.imagen}" class="card-img-top" alt="${proyectoActual.titulo}"/>
      <div class="card-body">
        <h2 class="card-title text-primary">${proyectoActual.titulo}</h2>
        <p class="card-text">${proyectoActual.Description}</p>
        <a href="${proyectoActual.enlace}" class="btn btn-primary"> ver proyecto</a> 
      </div>
   </div>
   `;
    
  }else{
    //8 si el proyecto no se encuentra, mostramos un mensaje de error
    const projectDetalleContainer = document.getElementById('detalles-proyecto');
    projectDetalleContainer.innerHTML =`<div class="alert alert-danger" role="alert"> Proyecto no encontrado
    </div>`;
  }
}
})


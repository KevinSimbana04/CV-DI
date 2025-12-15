document.addEventListener('DOMContentLoaded', function() {
    const tbody= document.querySelector("#tablaProyect tbody");
    const counText= document.getElementById('proyectosCount');


    let proyectos=JSON.parse(localStorage.getItem('proyectos')) || [];

    //Actaulizar contador
    counText.textContent= `${proyectos.length} registrados`;
    
    //Rellenar la tabla
    proyectos.forEach((proyecto,index) =>{
        const tr = document.createElement('tr');
        tr.innerHTML=`
            <td>${index +1}</td>
            <td>${proyecto.nombre}</td>
            <td>${proyecto.descripcion}</td>
            <td><img src="${proyecto.imagen}" width="70"</td>
        `;
        tbody.appendChild (tr);
    });
});
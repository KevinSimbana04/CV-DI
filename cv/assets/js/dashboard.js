const tabla= document.querySelector('#tablaProyect tbody');

const proyectos = JSON.parse(localStorage.getItem('proyectos')) ||[]

document.getElementById('proyectosCount').textContent= `${proyetos.length} registrados`;
if (proyectos.length ===0){
    tabla.innerHTML=`
        <tr>
            <td colspan="4" style="text-align:center; color:gray;">No hay proyectos registrados</td>
        </tr>
    `;
}else{
    tabla.innerHTML=proyectos.map((proyecto,index) =>`
        <tr>
            <td>${index +1}</td>
            <td>${proyecto.nombre}</td>
            <td>${proyecto.descripcion}</td>
            <td><img src="${proyecto.imagen}" width="70"</td>
        </tr>
    `).join('');
}


//Guardado de nuevo proyecto
formRegistro.addEventListener('submit', function(event) {

    event.preventDefault();

    const nuevoProyecto = {
        nombre: document.getElementById('nombre').value,
        descripcion: document.getElementById('descripcion').value,
        imagen: preview.src ||""
    };

    //Obtener proyectos existentes
    let proyectos= JSON.parse(localStorage.getItem('proyectos')) || [];

    //Agregar nuevo proyecto
    proyectos.push (nuevoProyecto);
    localStorage.setItem('proyectos', JSON.stringify(proyectos));
    alert ('Proyecto creado exitosamente');
    //Redigir a dashboard
    window.location.href = '/pages/dashboard.html';
 
});




 const formRegistro = document.getElementById('registroForm')

 formRegistro.addEventListener('submit', function(event) {
    event.preventDefault();

    const user =[
        nombres = document.getElementById('nombres').value,
        apellidos = document.getElementById('apellidos').value,
        cedula = document.getElementById('cedula').value,
        fecha= document.getElementById('fecha').value,
        email = document.getElementById('email').value,
        direccion = document.getElementById('direccion').value,
        username = document.getElementById('username').value,
        password = document.getElementById('password').value
    ];

    console.log(user);


    //LEER USUARIOS
    const users= JSON.parse(localStorage.getItem('users')) || [];
    users.push(user);

    //Guardar USUARIOS
    localStorage.setItem('users', JSON.stringify (users));

    alert('Registro Exitoso , Ya puedes Iniciar Sesion');
    
    //Redigir a la pagina de login
    window.location.href = '/pages/login.html';
 });
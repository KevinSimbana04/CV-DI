document.getElementById('loginForm').addEventListener('submit', function(event){
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    const users = JSON.parse(localStorage.getItem('users')) || []; 

    const userFound = users.find(
        u => (u.email === email) && (u.password === password)
    )

    console.log("Usuario registrado: ", users)
    console.log("Usuario ingresado: ",email, password)

    if(!userFound){
        alert('Usuario o contraseña incorrectos');
        return
    }

    localStorage.setItem('currentUser', JSON.stringify(userFound));
    alert('Inicio de sesión exitoso');
    window.location.href = '/pages/dashboard.html';
});
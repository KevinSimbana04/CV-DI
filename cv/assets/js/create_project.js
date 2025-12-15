document.addEventListener('DOMContentLoaded', () => {
    const form= document.getElementById('formProyecto');
    const prewiew= document.getElementById('previewImagen');
    const descripcion= document.getElementById('descripcion');
    const imagenInput= document.getElementById('imagen');

    //Previsualizacion de la imagen
    imagenInput.addEventListener('change', function() {
        const file= this.files[0];
        if (file) {
            const reader= new FileReader();
            reader.onload = function(e) {
                prewiew.src = e.target.result;
            }
            reader.readAsDataURL(file);
        } else {
            prewiew.src = '';
        }
    });
});
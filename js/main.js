function mostrarCategoria(categoria) {
    var categorias = document.querySelectorAll('.productos-categoria');
    categorias.forEach(function(seccion) {
        seccion.style.display = 'none';
    });
    var categoriaSeleccionada = document.getElementById(categoria);
    categoriaSeleccionada.style.display = 'block';
}
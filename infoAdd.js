// buscar elementos
const modal = document.getElementById('modal');
const foto = document.getElementById('fotoArtista');
const btnCerrar = document.querySelector('.cerrar');

// Si prefieres rellenar dinámicamente los datos, selecciona estos spans:
const spanTop = document.getElementById('topMundial');
const spanSeguidores = document.getElementById('seguidores');
const spanOyentes = document.getElementById('oyentes');

// Guardamos datos (ejemplo). Puedes cambiarlo o cargarlo dinámicamente.
const datosArtista = {
    top: '#232',
    seguidores: '9.231.588',
    oyentes: '27.794.958'
};

// abrir modal al click en la foto
if (foto) {
    foto.addEventListener('click', () => {
        // rellenar datos (si quieres cambiar dinámicamente)
        if (spanTop) spanTop.textContent = datosArtista.top;
        if (spanSeguidores) spanSeguidores.textContent = datosArtista.seguidores;
        if (spanOyentes) spanOyentes.textContent = datosArtista.oyentes;

        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // evita scroll detrás del modal
    });
} else {
    console.warn('No se encontró el elemento #fotoArtista. Verifica que el id exista y la ruta del HTML sea correcta.');
}

// cerrar modal con botón
if (btnCerrar) {
    btnCerrar.addEventListener('click', () => {
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    });
}

// cerrar modal al clickear fuera del contenido
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
});

// cerrar con Escape
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
});

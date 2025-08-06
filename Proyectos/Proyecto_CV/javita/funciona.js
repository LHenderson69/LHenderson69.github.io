document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const imageOptions = document.querySelectorAll('.image-option');
    const introScreen = document.getElementById('intro-screen');
    const contentSections = document.querySelectorAll('.content-section');
    const backArrows = document.querySelectorAll('.back-arrow');
    
    // Efecto al pasar el mouse
    imageOptions.forEach(option => {
        option.addEventListener('mouseenter', function() {
            this.classList.add('hover-active');
        });
        
        option.addEventListener('mouseleave', function() {
            this.classList.remove('hover-active');
        });
        
        // Click para mostrar contenido
        option.addEventListener('click', function() {
            const optionId = this.getAttribute('data-option');
            showContent(optionId);
        });
    });
    
    // Botones para volver
    backArrows.forEach(arrow => {
        arrow.addEventListener('click', backToIntro);
    });

    // Configurar eventos para las opciones
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const optionId = this.getAttribute('data-option');
            showContent(optionId);
        });
    });

    // Asignar eventos para las imágenes y flechas
    document.querySelectorAll('.image-option').forEach(option => {
        option.addEventListener('click', function() {
            const optionId = this.getAttribute('data-option');
            showContent(optionId);
        });
    });

    document.querySelectorAll('.back-arrow').forEach(arrow => {
        arrow.addEventListener('click', backToIntro);
    });
});


/* java nuevito */
// Función para mostrar contenido
function showContent(optionId) {
    // Ocultar pantalla inicial
    document.getElementById('intro-screen').classList.add('hidden');
    
    // Mostrar solo la sección seleccionada
    const selectedSection = document.getElementById(optionId);
    selectedSection.classList.remove('hidden');
    
    // Scroll al inicio del curriculum
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Mostrar la sección seleccionada
    let section = document.getElementById(optionId);
    section.classList.add('active');
    
    // Opcional: Scroll suave a la sección
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Función para volver
function backToIntro() {
    // Ocultar todas las secciones de curriculum
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Mostrar pantalla inicial
    document.getElementById('intro-screen').classList.remove('hidden');
    
    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/*---------------------------fin java nuevo----------------------*/

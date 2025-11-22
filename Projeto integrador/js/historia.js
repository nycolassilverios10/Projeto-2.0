// Scripts JavaScript específicos para a página "História".

document.addEventListener('DOMContentLoaded', () => {
    
    // Animação dos itens da linha do tempo ao rolar a página
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    if (timelineItems.length > 0) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Para a animação não repetir
                }
            });
        }, {
            threshold: 0.1 // A animação começa quando 10% do item está visível
        });

        timelineItems.forEach(item => {
            observer.observe(item);
        });
    }

});
// Scripts JavaScript específicos para a página "Impacto na Sociedade".

document.addEventListener('DOMContentLoaded', () => {
    
    // Animação dos cards de impacto ao rolar a página
    const impactCards = document.querySelectorAll('.impact-card');
    
    if (impactCards.length > 0) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1 
        });

        impactCards.forEach(card => {
            observer.observe(card);
        });
    }

});
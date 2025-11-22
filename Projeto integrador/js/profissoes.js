// Scripts JavaScript específicos para a página "Profissões".

document.addEventListener('DOMContentLoaded', () => {
    
    // Funcionalidade do Accordion
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');

        header.addEventListener('click', () => {
            // Verifica se o item clicado já está ativo
            const isActive = item.classList.contains('active');
            
            // Opcional: Fecha todos os outros itens antes de abrir o novo
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.accordion-content').style.maxHeight = null;
            });
            
            // Se o item não estava ativo, abre
            if (!isActive) {
                item.classList.add('active');
                // Define o maxHeight para o tamanho real do conteúdo, permitindo a animação
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

});
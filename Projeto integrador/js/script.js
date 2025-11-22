document.addEventListener('DOMContentLoaded', () => {

    /**
     * LÓGICA DO MENU LATERAL ATIVO (CORRIGIDA)
     * Agora ele ignora links com hash (#), resolvendo o bug do botão de Contato ficar azul.
     */
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        const navLinks = sidebar.querySelectorAll('.nav-links a');
        // Pega apenas o caminho do arquivo (ex: /index.html) da URL atual do navegador
        const currentLocationPath = window.location.pathname;

        navLinks.forEach(link => {
            // Cria um objeto URL para o link do menu para facilitar a análise
            const linkUrl = new URL(link.href, window.location.origin);

            // 1. Verifica se o caminho do arquivo é o mesmo (ex: ambos são index.html)
            if (linkUrl.pathname === currentLocationPath) {
                
                // 2. A CORREÇÃO: Verifica se o link tem uma # (âncora).
                // Se tiver hash (ex: #contato), nós PULAMOS e não marcamos como ativo.
                // Queremos marcar apenas a página real, não seções dela.
                if (linkUrl.hash !== '') {
                    return; 
                }

                // Se chegou aqui, é a página real. Limpa os outros e ativa este.
                sidebar.querySelectorAll('.nav-links li.active').forEach(li => li.classList.remove('active'));
                link.closest('li').classList.add('active');
            }
        });
    }

    // LÓGICA DA ANIMAÇÃO AO ROLAR (SCROLL ANIMATION)
    const animatedElements = document.querySelectorAll('.gateway-card, .highlight-item, .curiosity-card');
    
    if (animatedElements.length > 0) {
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

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Lógica do Modal e Seletor de Tema
    const settingsModal = document.getElementById('settings-modal');
    const openModalBtn = document.getElementById('open-settings-modal');
    const closeModalBtn = document.getElementById('close-settings-modal');
    const themeToggle = document.getElementById('theme-toggle');

    const openModal = () => {
        if (settingsModal) document.body.classList.add('modal-open');
    };

    const closeModal = () => {
        if (settingsModal) document.body.classList.remove('modal-open');
    };

    if (openModalBtn) {
        openModalBtn.addEventListener('click', (event) => {
            event.preventDefault();
            openModal();
        });
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (settingsModal) {
        settingsModal.addEventListener('click', (event) => {
            if (event.target === settingsModal) closeModal();
        });
    }

    const userTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const applyTheme = (theme) => {
        const isLightTheme = theme === 'light';
        document.body.classList.toggle('light-theme', isLightTheme);
        if(themeToggle) themeToggle.checked = isLightTheme;
    };

    if (userTheme) {
        applyTheme(userTheme);
    } else {
        applyTheme(systemTheme ? 'dark' : 'light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('change', () => {
            const newTheme = themeToggle.checked ? 'light' : 'dark';
            applyTheme(newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

});
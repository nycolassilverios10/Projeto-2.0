document.addEventListener('DOMContentLoaded', () => {

    // =================================== //
    // ====== CÓDIGO DO MENU LATERAL ====== //
    // =================================== //
    const btnMobile = document.getElementById('btn-mobile');
    if (btnMobile) {
        function toggleMenu(event) {
            if (event.type === 'touchstart') event.preventDefault();
            const nav = document.querySelector('.menu-fixo');
            nav.classList.toggle('ativo');
            document.body.classList.toggle('menu-aberto');
            const menuAtivo = nav.classList.contains('ativo');
            event.currentTarget.setAttribute('aria-expanded', menuAtivo);
            event.currentTarget.setAttribute('aria-label', menuAtivo ? 'Fechar Menu' : 'Abrir Menu');
        }
        btnMobile.addEventListener('click', toggleMenu);
        btnMobile.addEventListener('touchstart', toggleMenu);

        const linksDoMenu = document.querySelectorAll('#menu-lista a');
        linksDoMenu.forEach(link => {
            link.addEventListener('click', () => {
                const nav = document.querySelector('.menu-fixo');
                if (nav.classList.contains('ativo')) {
                    nav.classList.remove('ativo');
                    document.body.classList.remove('menu-aberto');
                    btnMobile.setAttribute('aria-expanded', 'false');
                    btnMobile.setAttribute('aria-label', 'Abrir Menu');
                }
            });
        });
    }

    // ============================================= //
    // ====== CÓDIGO DO CARROSSEL DE PROFISSÕES ====== //
    // ============================================= //
    const slides = document.querySelectorAll('.carrossel .slide');
    if (slides.length > 0) {
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        let indexAtivo = 0;

        function atualizarSlides() {
            slides.forEach((slide, i) => {
                slide.classList.remove('ativo', 'anterior', 'proximo');
                const anteriorIndex = (indexAtivo - 1 + slides.length) % slides.length;
                const proximoIndex = (indexAtivo + 1) % slides.length;

                if (i === indexAtivo) {
                    slide.classList.add('ativo');
                } else if (i === anteriorIndex) {
                    slide.classList.add('anterior');
                } else if (i === proximoIndex) {
                    slide.classList.add('proximo');
                }
            });
        }

        nextBtn.addEventListener('click', () => {
            indexAtivo = (indexAtivo + 1) % slides.length;
            atualizarSlides();
        });

        prevBtn.addEventListener('click', () => {
            indexAtivo = (indexAtivo - 1 + slides.length) % slides.length;
            atualizarSlides();
        });

        atualizarSlides();
    }
});
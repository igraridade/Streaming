document.addEventListener('DOMContentLoaded', function() {
    // MODAL
    const modal = document.getElementById('modalGerenciador');
    if (modal) {
        const toggleModal = (active) => modal.classList.toggle('active', active);
        
        [document.getElementById('btnGerenciar'), document.getElementById('abrirGerenciador')].forEach(btn => {
            btn?.addEventListener('click', () => toggleModal(true));
        });
        
        [document.getElementById('fecharModal'), document.getElementById('btnCancelar')].forEach(btn => {
            btn?.addEventListener('click', () => toggleModal(false));
        });
        
        modal.addEventListener('click', (e) => e.target === modal && toggleModal(false));

        // PERFIS
        const setupDeleteButtons = () => {
            document.querySelectorAll('.btn-deletar').forEach(btn => {
                btn.onclick = (e) => {
                    const perfil = e.target.closest('.perfil-item');
                    const nome = perfil.querySelector('.nome').textContent;
                    
                    if (confirm(`Deletar perfil "${nome}"?`)) {
                        perfil.remove();
                        document.querySelector('.escolha__lista')?.querySelectorAll('a').forEach(link => {
                            if (link.querySelector('.perfil__texto')?.textContent === nome) link.remove();
                        });
                    }
                };
            });
        };

        const adicionarPerfil = (nome) => {
            const grid = document.getElementById('perfilsGrid');
            const item = document.createElement('div');
            item.className = 'perfil-item';
            item.innerHTML = `
                <img src="img/perfil.png" alt="${nome}">
                <div class="nome">${nome}</div>
                <div class="acao">
                    <button class="btn-editar">Editar</button>
                    <button class="btn-deletar">Deletar</button>
                </div>
            `;
            grid.appendChild(item);
            setupDeleteButtons();

            const lista = document.querySelector('.escolha__lista');
            if (lista) {
                const link = document.createElement('a');
                link.href = 'principal.html';
                link.innerHTML = `<li><img src="img/perfil.png" alt="${nome}" class="perfil__foto"><p class="perfil__texto">${nome}</p></li>`;
                lista.insertBefore(link, lista.querySelector('.mais')?.parentElement);
            }
        };

        document.querySelectorAll('.btn-editar').forEach(btn => {
            btn.onclick = () => alert('Funcionalidade de edição em desenvolvimento');
        });

        document.querySelector('.btn-adicionar').onclick = () => {
            const nome = prompt('Digite o nome do novo perfil:');
            if (nome?.trim()) {
                adicionarPerfil(nome);
                alert(`Perfil "${nome}" adicionado com sucesso!`);
            }
        };

        document.getElementById('adicionarPerfil').onclick = (e) => {
            e.preventDefault();
            modal.classList.add('active');
        };

        setupDeleteButtons();
    }

    // CARROSSEL
    document.querySelectorAll('.carrossel').forEach(carrossel => {
        const lista = carrossel.querySelector('.container__lista');
        const items = lista.querySelectorAll('.carrossel_item');
        let scrollPosition = 0;
        const scrollDistance = 308 * 3;

        const updateCarousel = () => {
            lista.style.transform = `translateX(-${scrollPosition}px)`;
        };

        const handleScroll = (direction) => {
            const maxScroll = (items.length * 308) - lista.parentElement.clientWidth;
            if (direction === 'right') {
                scrollPosition = scrollPosition >= maxScroll - 50 ? 0 : Math.min(scrollPosition + scrollDistance, maxScroll);
            } else {
                scrollPosition = scrollPosition <= 0 ? maxScroll : Math.max(scrollPosition - scrollDistance, 0);
            }
            updateCarousel();
        };

        carrossel.querySelector('.btnright').onclick = () => handleScroll('right');
        carrossel.querySelector('.btnleft').onclick = () => handleScroll('left');
    });

    // FILME
    const filmes = {
        encanto: { poster: 'img/encanto-poster.jpg', titulo: 'Encanto' },
        moana: { poster: 'img/thumb1.jpg', titulo: 'Moana' },
        frozen: { poster: 'img/thumb2.jpg', titulo: 'Frozen' },
        luca: { poster: 'img/thumb3.jpg', titulo: 'Luca' },
        soul: { poster: 'img/thumb4.jpg', titulo: 'Soul' },
        raya: { poster: 'img/thumb5.jpg', titulo: 'Raya e o Último Dragão' },
        coco: { poster: 'img/thumb6.jpg', titulo: 'Viva - A Vida é uma Festa' },
        red: { poster: 'img/thumb7.jpg', titulo: 'Red: Crescer é uma Fera' },
        reileao: { poster: 'img/classico1.jpg', titulo: 'O Rei Leão' },
        aladdin: { poster: 'img/classico2.jpg', titulo: 'Aladdin' },
        mulan: { poster: 'img/classico3.jpg', titulo: 'Mulan' },
        pocahontas: { poster: 'img/classico4.jpg', titulo: 'Pocahontas' },
        belfera: { poster: 'img/classico5.jpg', titulo: 'A Bela e a Fera' },
        cinderela: { poster: 'img/classico6.jpg', titulo: 'Cinderela' },
        bambi: { poster: 'img/classico7.jpg', titulo: 'Bambi' },
        avengers: { poster: 'img/marvel1.jpg', titulo: 'Vingadores: Ultimato' },
        spiderman: { poster: 'img/marvel2.jpg', titulo: 'Homem-Aranha' },
        pantera: { poster: 'img/marvel3.jpg', titulo: 'Pantera Negra' },
        thor: { poster: 'img/marvel4.jpg', titulo: 'Thor' },
        doctrostranho: { poster: 'img/marvel5.jpg', titulo: 'Doutor Estranho' },
        guardioes: { poster: 'img/marvel6.jpg', titulo: 'Guardiões da Galáxia' },
        capitamarvel: { poster: 'img/marvel7.jpg', titulo: 'Capitã Marvel' }
    };

    const filmePoster = document.getElementById('filmePoster');
    if (filmePoster) {
        const filme = filmes[new URLSearchParams(window.location.search).get('id')] || filmes.encanto;
        filmePoster.src = filme.poster;
        filmePoster.alt = filme.titulo;
        document.title = `Disney+ - ${filme.titulo}`;
    }

    const playButton = document.querySelector('.play-overlay');
    if (playButton) {
        playButton.addEventListener('click', () => {
            alert('Reproduzindo vídeo...');
        });
    }
});

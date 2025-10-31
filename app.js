// Banco de dados de músicas por categoria
// Biblioteca principal - músicas variadas
const musicas = [
    {
        titulo: "Melody of Dreams",
        artista: "The Night Owls",
        capaUrl: "https://picsum.photos/200/200?random=1"
    },
    {
        titulo: "Sunset Vibes",
        artista: "Summer Beats",
        capaUrl: "https://picsum.photos/200/200?random=2"
    },
    {
        titulo: "Urban Rhythm",
        artista: "City Sounds",
        capaUrl: "https://picsum.photos/200/200?random=3"
    },
    {
        titulo: "Ocean Waves",
        artista: "Chill Collective",
        capaUrl: "https://picsum.photos/200/200?random=4"
    },
    {
        titulo: "Digital Dreams",
        artista: "Tech Beats",
        capaUrl: "https://picsum.photos/200/200?random=5"
    },
    {
        titulo: "Mountain Echo",
        artista: "Nature Sounds",
        capaUrl: "https://picsum.photos/200/200?random=6"
    }
];

// Playlist de Pop
const playlistPop = [
    {
        titulo: "Dancing Stars",
        artista: "Luna Pop",
        capaUrl: "https://picsum.photos/200/200?random=7"
    },
    {
        titulo: "Summer Love",
        artista: "The Dreamers",
        capaUrl: "https://picsum.photos/200/200?random=8"
    },
    {
        titulo: "City Lights",
        artista: "Modern Hearts",
        capaUrl: "https://picsum.photos/200/200?random=9"
    }
];

// Playlist de Rock
const playlistRock = [
    {
        titulo: "Electric Storm",
        artista: "Thunder Roads",
        capaUrl: "https://picsum.photos/200/200?random=10"
    },
    {
        titulo: "Night Drive",
        artista: "The Cruisers",
        capaUrl: "https://picsum.photos/200/200?random=11"
    },
    {
        titulo: "Wild Hearts",
        artista: "Steel Dragons",
        capaUrl: "https://picsum.photos/200/200?random=12"
    }
];

// Playlist de Eletrônica
const playlistEletronica = [
    {
        titulo: "Digital Pulse",
        artista: "Cyber Beats",
        capaUrl: "https://picsum.photos/200/200?random=13"
    },
    {
        titulo: "Neon Nights",
        artista: "Circuit Break",
        capaUrl: "https://picsum.photos/200/200?random=14"
    },
    {
        titulo: "Future Dreams",
        artista: "Electronic Minds",
        capaUrl: "https://picsum.photos/200/200?random=15"
    }
];

/**
 * Cria um elemento de card de música com HTML semântico
 * @param {Object} musica - Objeto contendo dados da música
 * @returns {HTMLElement} Elemento do card criado
 */
function criarCardMusica(musica) {
    // Criar o elemento article para o card
    const card = document.createElement('article');
    card.className = 'musica-card';
    
    // Criar a imagem com lazy loading
    const imagem = document.createElement('img');
    imagem.src = musica.capaUrl;
    imagem.alt = `Capa do álbum: ${musica.titulo}`;
    imagem.loading = 'lazy'; // Carregamento lazy para melhor performance
    
    // Criar o título
    const titulo = document.createElement('h3');
    titulo.textContent = musica.titulo;
    
    // Criar o nome do artista
    const artista = document.createElement('p');
    artista.textContent = musica.artista;
    
    // Montar o card
    card.appendChild(imagem);
    card.appendChild(titulo);
    card.appendChild(artista);
    
    // Adicionar interatividade
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Tocar ${musica.titulo} por ${musica.artista}`);
    
    return card;
}

/**
 * Renderiza uma lista de músicas em um container específico
 * @param {Array} listaMusicas - Array de objetos de música
 * @param {string} containerId - ID do elemento onde as músicas serão renderizadas
 */
function renderizarListaMusicas(listaMusicas, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Limpar o conteúdo existente
    container.innerHTML = '';
    
    // Criar um fragmento para melhor performance
    const fragmento = document.createDocumentFragment();
    
    // Adicionar cada música ao fragmento
    listaMusicas.forEach(musica => {
        const card = criarCardMusica(musica);
        fragmento.appendChild(card);
    });
    
    // Adicionar todos os cards de uma vez
    container.appendChild(fragmento);
}

/**
 * Renderiza todas as seções de música
 */
function renderizarMusicas() {
    // Renderizar biblioteca principal
    renderizarListaMusicas(musicas, 'lista-de-musicas');
    
    // Renderizar playlists por gênero
    renderizarListaMusicas(playlistPop, 'playlist-pop');
    renderizarListaMusicas(playlistRock, 'playlist-rock');
    renderizarListaMusicas(playlistEletronica, 'playlist-eletronica');
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', renderizarMusicas);

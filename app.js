// Array de objetos que simula um banco de dados de músicas
// Cada objeto representa uma música com suas propriedades
const musicas = [
    {
        // titulo: nome da música
        titulo: "Melody of Dreams",
        // artista: nome do cantor ou banda
        artista: "The Night Owls",
        // capaUrl: endereço da imagem da capa do álbum
        // Usando picsum.photos para gerar imagens aleatórias de 200x200 pixels
        capaUrl: "https://picsum.photos/200/200?random=1"
    },
    {
        titulo: "Sunset Vibes",
        artista: "Summer Beats",
        // random=2 garante uma imagem diferente da primeira música
        capaUrl: "https://picsum.photos/200/200?random=2"
    },
    {
        titulo: "Urban Rhythm",
        artista: "City Sounds",
        // random=3 garante uma imagem diferente das anteriores
        capaUrl: "https://picsum.photos/200/200?random=3"
    },
    {
        titulo: "Ocean Waves",
        artista: "Chill Collective",
        // random=4 garante uma imagem diferente das anteriores
        capaUrl: "https://picsum.photos/200/200?random=4"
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
 * Renderiza todos os cards de música na interface
 */
function renderizarMusicas() {
    // Obter o container das músicas
    const listaDeMusicas = document.getElementById('lista-de-musicas');
    
    // Limpar o conteúdo existente
    listaDeMusicas.innerHTML = '';
    
    // Criar um fragmento para melhor performance
    const fragmento = document.createDocumentFragment();
    
    // Adicionar cada música ao fragmento
    musicas.forEach(musica => {
        const card = criarCardMusica(musica);
        fragmento.appendChild(card);
    });
    
    // Adicionar todos os cards de uma vez
    listaDeMusicas.appendChild(fragmento);
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', renderizarMusicas);

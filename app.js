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

// Função que cria e exibe os cards de música na interface
function renderizarMusicas() {
    // Obtém a referência do elemento onde as músicas serão inseridas
    const listaDeMusicas = document.getElementById('lista-de-musicas');
    
    // Limpa o conteúdo anterior da lista
    listaDeMusicas.innerHTML = '';
    
    // Para cada música no array, cria um card
    musicas.forEach(musica => {
        // Cria o HTML do card usando template string
        const cardHTML = `
            <div class="musica-card">
                <img src="${musica.capaUrl}" alt="Capa de ${musica.titulo}">
                <h3>${musica.titulo}</h3>
                <p>${musica.artista}</p>
            </div>
        `;
        
        // Adiciona o card à lista de músicas
        listaDeMusicas.innerHTML += cardHTML;
    });
}

// Chama a função quando a página carregar
document.addEventListener('DOMContentLoaded', renderizarMusicas);

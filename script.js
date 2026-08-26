const campoTermo = document.getElementById('termo');
const btnBuscar = document.getElementById('btnBuscar');
const resultados = document.getElementById('resultados');
const mensagem = document.getElementById('mensagem');

async function buscarLivros() {
    const termo = campoTermo.value.trim();

    if (termo === '') {
        mensagem.textContent = 'Digite um título ou autor antes de pesquisar.';
        resultados.innerHTML = '';
        return;
    }

    mensagem.textContent = 'Buscando livros...';
    resultados.innerHTML = '';
    btnBuscar.disabled = true;

    try {
        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(termo)}&limit=10`;
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error('Não foi possível obter os dados da API.');
        }

        // A resposta da API é convertida de JSON para um objeto JavaScript.
        const dados = await resposta.json();
        mostrarLivros(dados.docs);
    } catch (erro) {
        console.error(erro);
        mensagem.textContent = 'Ocorreu um erro ao realizar a busca. Tente novamente.';
    } finally {
        btnBuscar.disabled = false;
    }
}

function mostrarLivros(livros) {
    if (!livros || livros.length === 0) {
        mensagem.textContent = 'Nenhum livro foi encontrado.';
        return;
    }

    mensagem.textContent = `${livros.length} resultado(s) encontrado(s):`;

    livros.forEach((livro) => {
        const card = document.createElement('article');
        card.classList.add('livro');

        const areaCapa = document.createElement('div');

        if (livro.cover_i) {
            const imagem = document.createElement('img');
            imagem.src = `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg`;
            imagem.alt = `Capa do livro ${livro.title}`;
            areaCapa.appendChild(imagem);
        } else {
            const semCapa = document.createElement('div');
            semCapa.classList.add('sem-capa');
            semCapa.textContent = 'Sem capa';
            areaCapa.appendChild(semCapa);
        }

        const info = document.createElement('div');
        info.classList.add('info-livro');

        const titulo = document.createElement('h2');
        titulo.textContent = livro.title || 'Título não informado';

        const autor = document.createElement('p');
        autor.innerHTML = `<strong>Autor:</strong> ${livro.author_name ? livro.author_name.join(', ') : 'Não informado'}`;

        const ano = document.createElement('p');
        ano.innerHTML = `<strong>Primeira publicação:</strong> ${livro.first_publish_year || 'Não informada'}`;

        const edicoes = document.createElement('p');
        edicoes.innerHTML = `<strong>Edições cadastradas:</strong> ${livro.edition_count ?? 'Não informado'}`;

        info.appendChild(titulo);
        info.appendChild(autor);
        info.appendChild(ano);
        info.appendChild(edicoes);

        card.appendChild(areaCapa);
        card.appendChild(info);
        resultados.appendChild(card);
    });
}

btnBuscar.addEventListener('click', buscarLivros);

campoTermo.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        buscarLivros();
    }
});

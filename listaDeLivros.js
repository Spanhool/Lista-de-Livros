/// LISTA DE LIVROS ///
const prompt = require('prompt-sync')();

const books = [
    {
        id: 1,
        tittle: 'O Senhor dos Aneis',
        genero: 'Fantasia',
    }
];

console.log('\nSeja bem vindo ao aplicativo de livros!!\n')

const opcoes = [
    '1- Adicionar um livro',
    '2- Listar livros',
    '3- Sair\n'
]

function mostrarOpcoes() {
    console.log('\nEscolha uma opção:');
    opcoes.forEach(opcao => {
        console.log(opcao);
    });
    const opcao = prompt('Digite a opção desejada: ');
    console.clear();
    return opcao;

}

function adicionarLivro() {
    const tittle = prompt('Digite o nome do livro: ');
    const genero = prompt('Digite o genero do livro: ')
    console.log();

    const newBook = {
        id: books.length + 1,
        tittle: tittle,
        genero: genero
    }
    books.push(newBook)
    console.clear()
}

function listarLivros() {
    if (books.length === 0) {
        console.log('Nenhum livro listado');
    } else {
        console.log('\nLivros cadastrados:');
        books.forEach((book => {
            console.log(`ID: ${book.id}, Titulo: ${book.tittle}, Genero: ${book.genero}`);
        }
        ))
    }

}

function sair() {
    console.log('Encerrando o programa ate a proxima!!');
    process.exit();
}

let rodando = true;

while (rodando) {
    const opcaoEscolhida = mostrarOpcoes()

    switch (opcaoEscolhida) {
        case '1':
            adicionarLivro()
            break;
        case '2':
            listarLivros()
            break;
        case '3':
            sair()
            break;
    }

}


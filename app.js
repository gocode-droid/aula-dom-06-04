
//  Nível Iniciante: Condições Simples
// Foco em entender a sintaxe básica de if e else.

// Par ou Ímpar: Crie um script que receba um número e verifique se ele é par ou ímpar.
// let numero = 3

// if (numero /2 === 1) {
//     console.log("PAR");

// } else {
//     console.log("ÍMPAR");
// }

// Maioridade: Escreva um programa que verifique se uma pessoa já pode tirar a carteira de motorista (idade maior ou igual a 18).
// let idade = 17

// if (idade >= 18) {
//     console.log("pode tirar CNH");

// } else {
//     console.log("não pode tirar CNH");
// }

// Login Simples: Crie uma variável senha. Se a senha for igual a "1234", exiba "Acesso Permitido". Caso contrário, "Acesso Negado".
// let senhaValida = 1235

// if(senhaValida === 1234) {
//     console.log("senha válida");

// } else {
//     console.log("senha inválida");
// }

//  Nível Intermediário: Operadores Lógicos e else if

// Aqui você começará a combinar condições e lidar com mais de dois caminhos possíveis.

// Aprovação Escolar: Receba três notas de um aluno. Calcule a média:

// Se a média for 7 ou mais: "Aprovado".

// Entre 5 e 6.9: "Recuperação".

// Abaixo de 5: "Reprovado".

// let nota1 = 7
// let nota2 = 6
// let nota3 = 8
// let media = (nota1 + nota2 + nota3)/3

// if(media >= 7) {
//     console.log(`Aprovado`);

// } else if (media < 5) {
//     console.log(`Reprovado`);
// }

// else {
//     console.log(`Recuperação`);
// }

// Cálculo de IMC: Com base no peso e altura, calcule o IMC e exiba a categoria (Baixo peso, Peso normal, Sobrepeso, etc.).
// let altura = 1.73
// let peso = 82
// let imc = peso / altura**2

// if (imc < 18.5) {
//     console.log("Baixo peso");
// } else if (imc < 25) {
//     console.log("Peso normal");
// } else if (imc < 30) {
//     console.log("Sobrepeso");
// } else {
//     console.log("Obesidade");
// }

// Maior de Três: Receba três números e determine qual deles é o maior.
// let valor1 = 10
// let valor2 = 20
// let valor3 = 22

// if (valor1 > valor2 && valor1 > valor3) {
//     console.log("valor 1 maior que todos");

// } else if (valor2 > valor1 && valor2 > valor3) {
//     console.log("valor 2 maior que todos");

// } else {
//     console.log("valor 3 maior que todos")
// }

//  Nível Avançado: Lógica de Negócio e Validações


// Desafios que exigem pensar em múltiplos cenários simultâneos.

// Calculadora de Desconto: Crie um sistema para uma loja:

// Compras acima de R$ 500,00: 15% de desconto.

// Compras entre R$ 200,00 e R$ 500,00: 10% de desconto.

// Abaixo de R$ 200,00: Sem desconto.
// let compras = 199;

// if (compras > 500) {
//     console.log(`Valor com 15% de desconto: R$ ${(0.85 * compras)}`);

// } else if (compras >= 200 && compras<=500) {
//     console.log(`Valor com 10% de desconto: R$ ${(0.90 * compras)}`);

// } else {
//     console.log(`Valor sem desconto: R$ ${compras}`);
// }

// Desafio extra: Se o cliente for "VIP", adicione mais 5% de desconto fixo sobre o valor já com o primeiro desconto aplicado.


//recorrer arrays
// usuarios.map (() => {

// })

// const values = [100, 200, 300, 400, 500]
// values.map((value) => {
//     console.log(value * 1.25);
// })

// const alunos = [
//     { nome: "Lucas", nota: 7, tipoCota: "ampla concorrencia" },
//     { nome: "Carla", nota: 9, tipoCota: "escola publica" },
//     { nome: "Pedro", nota: 5, tipoCota: "baixa renda" },
//     { nome: "Ana", nota: 8, tipoCota: "ampla concorrencia" },
//     { nome: "Marcos", nota: 6, tipoCota: "escola publica" },
//     { nome: "Beatriz", nota: 10, tipoCota: "baixa renda" },
//     { nome: "Rafael", nota: 4, tipoCota: "ampla concorrencia" },
//     { nome: "Fernanda", nota: 7, tipoCota: "escola publica" },
//     { nome: "Gustavo", nota: 6, tipoCota: "baixa renda" },
//     { nome: "Julia", nota: 9, tipoCota: "ampla concorrencia" }
// ];

// alunos.map((aluno) => {
//     if (aluno.tipoCota === "escola publica") {
//         let novanota = aluno.nota * 1.05
//         aluno.novanota = Number(novanota.toFixed(2))
//         console.log(aluno);
//     }
// })

// push insere dados no Array

// let usuario = {
//     nome: "Julia", 
//     nota: 9, 
//     tipoCota: "PCD"
// }

// alunos.push(usuario)
// alunos.push("Teste")
// console.log(alunos);

// let elementosFiltrados = alunos.filter((alunos) =>
//     alunos.tipoCota === "escola publica"
// )
// console.log(elementosFiltrados);

//Find encontrar elemento
// let elementoEncontrado = alunos.find ((aluno) => aluno.nome === "Pedro")
// console.log(elementoEncontrado);

// const filmes = [
//     { titulo: "Matrix", ano: 1999 },
//     { titulo: "Avatar", ano: 2009 },
//     { titulo: "Inception", ano: 2010 }
// ];


// // Use for e if para verificar se existe algum filme lançado antes do ano 2000. Se existir, imprima "Existe filme antigo".

// let filmesAntigos = filmes.filter((filme) => filme.ano < 2000)

// if (filmesAntigos.lenght > 0) {
//     console.log("Existe filme antigo");

// }
// console.log(filmesAntigos);

// filter com objetos

// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 },
//   { nome: "Teclado", preco: 150 }
// ];

// // Retorne apenas os produtos com preço maior que 100.
// let maiorpreco = produtos.filter((precomaior) => precomaior.preco > 100)

// if (maiorpreco.lenght > 0) {
//     console.log("maior preco");

// }
// console.log(maiorpreco);


// find com objetos
// const usuarios = [
//     { id: 1, nome: "Ana" },
//     { id: 2, nome: "Carlos" },
//     { id: 3, nome: "João" }
// ];

//  Encontre o usuário com id = 2.
// const usuarioEncontrado = usuarios.find((usuario) => {
//     return usuario.id === 2;
// });
// console.log(usuarioEncontrado);
// ou
// let elementoEncontrado = usuarios.find((usuario) => usuario.id === 2);
// console.log(elementoEncontrado);



// filter com múltiplas condições
// const usuarios = [
//     { nome: "Ana", idade: 20, ativo: true },
//     { nome: "Carlos", idade: 17, ativo: true },
//     { nome: "João", idade: 25, ativo: false }
// ];

//  Retorne apenas usuários maiores de 18 e ativos

// let elementoEncontrado = usuarios.filter((usuario) => usuario.idade >= 18 && usuario.ativo === true);
// console.log(elementoEncontrado);


// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 }
// ];

//  Crie um novo array com:
// { nome: "Notebook",  preco: 3000, precoFormatado: "R$ 3000" }
// produtos.map((produto) => {
//     produto.precoFormatado = produto.preco * 0.9
// })
// console.log(produtos)


// const usuarios = [
//   { id: 1, nome: "Ana" },
//   { id: 2, nome: "Carlos" },
//   { id: 3, nome: "João" }
// ];

//  Encontre o usuário com nome "João"
// let elementoEncontrado = usuarios.find ((usuario) => usuario.nome === "João")
// console.log(elementoEncontrado);



// const carrinho = [
//   { produto: "Camisa", preco: 50 }
// ];

//  Adicione mais 2 produtos ao carrinho

// const pedidos = [
//   { id: 1, total: 100, pago: true },
//   { id: 2, total: 200, pago: false },
//   { id: 3, total: 150, pago: true }
// ];

//  Retorne um array somente com os totais dos pedidos pagos


// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 }
// ];

//  Aplique 10% de desconto em todos os produtos
// tem algo errado, corrigir

// let newArray = []
// produtos.map((produto) => {
// if(produto.nome === "Notebook") {
//     newArray.push(produto)
//     produto.precoFormatado = R$ ${produto.preco}
// }
// })
// console.log(newArray);

//  Verifique se existe um usuário com email "teste@email.com"

// const usuarios = [
//   { nome: "Ana", idade: 20 }
// ];

//  Se não existir ninguém com nome "Carlos", adicione ele no array

// const pedidos = [
//   { id: 1, cliente: "Ana", entregue: true },
//   { id: 2, cliente: "Carlos", entregue: false },
//   { id: 3, cliente: "Ana", entregue: false }
// ];

//

// Filtre pedidos da "Ana"
// Encontre o primeiro que não foi entregue

// const usuarios = [
//   { nome: "Ana", idade: 20, compras: [100, 200] },
//   { nome: "Carlos", idade: 30, compras: [50] },
//   { nome: "João", idade: 25, compras: [] }
// ];

//

// Retorne usuários que já fizeram compras
// Crie um array com o total gasto por cada usuário
// Encontre quem mais gastou





//////////////////////////////////////////////////////////////////////////////////////////////
// Manipulação de DOM
// Capturar elementos

// capturar elemento por ID
// let section = document.querySelector("#identificador")

// capturar elemento por class
// let section = document.querySelector(".identificador")

// capturar elemento por tag
// let section = document.querySelector("section")

// Adiciona classes
// let section = document.querySelector("#identificador")
// let body = document.querySelector("body")

// Remove classes
// section.classList.add("oiSom")
// body.classList.add("Testando")

//Escrevendo dentro de tags
// let h1 = document.querySelector("#titulo")
// h1.innerText = "Aprenda a sonegar imposto com: 85 98842312"

// Criando TAGS
// section.innerHTML +=
//     `<h2>Alguma coisa</h2>`


// function renderHTML(params) {
// Criando Tags
// let div = document.createElement("div")

// Captura uma tag
// let body = document.querySelector("body")

// Escrevendo um h2 dentro da nossa div
// div.innerHTML = `<h2>Alguma coisa</h2>`

// Inserir a div para dentro do body
// body.appendChild(div)

// Remover o botão de dentro do body
// body.removeChild(button)
// }

// function alterarTexto() {
//     let p = document.querySelector("#texto")
//     if(p.textContent === "Texto original") {
//         p.innerText = "Texto alterado"
//         return
//     }
//     p.innerText = "Texto original"
// }

// function alterarClasse() {
//     let div = document.querySelector(".box")
//     div.classList.add("ativo")
// }

// 1. Seleção dos elementos que vamos manipular
const inputProduto = document.querySelector('.input-produto');
const btnAdd = document.querySelector('.btn-add');
const listaProdutos = document.querySelector('.lista-produtos');

// 2. Função que executa a lógica de adicionar o produto
function adicionarProduto() {
    // Captura o valor que o usuário digitou
    const nomeProduto = inputProduto.value;

    // Validação simples: não adiciona se o input estiver vazio
    if (nomeProduto.trim() !== "") {
        
        // Criar um novo elemento <li>
        const novoItem = document.createElement('li');
        
        // Definir o texto do <li> como o valor do input
        novoItem.textContent = nomeProduto;

        // Inserir o novo <li> dentro da nossa <ul> (lista-produtos)
        listaProdutos.appendChild(novoItem);

        // Limpar o campo de input e colocar o foco nele novamente
        inputProduto.value = "";
        inputProduto.focus();
    } else {
        alert("Por favor, digite o nome de um produto!");
    }
}

// 3. Ouvinte de Evento: Dispara a função quando o botão for clicado
btnAdd.addEventListener('click', adicionarProduto);
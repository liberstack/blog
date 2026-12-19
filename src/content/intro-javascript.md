# Introdução ao JavaScript

JavaScript é uma linguagem de programação usada para criar páginas web interativas, aplicações de servidor, ferramentas de linha de comando, aplicativos móveis e programas para desktop. Este tutorial apresenta a linguagem em uma sequência progressiva. Cada seção acrescenta uma ideia que será usada nas próximas.

Os exemplos podem ser testados no console do navegador ou em um arquivo executado com Node.js.

## Como executar os exemplos

### No console do navegador

1. Abra qualquer página no navegador.
2. Pressione `F12` ou use o menu **Inspecionar**.
3. Abra a aba **Console**.
4. Digite um exemplo e pressione `Enter`.

### Com Node.js

Crie um arquivo chamado `exemplo.js` e execute-o no terminal:

```bash
node exemplo.js
```

Para verificar se o Node.js está instalado:

```bash
node --version
```

## De onde veio o JavaScript

O JavaScript foi criado por Brendan Eich em 1995, na Netscape. A primeira versão foi desenvolvida em poucas semanas para adicionar comportamento às páginas web. A linguagem recebeu inicialmente o nome Mocha, depois LiveScript e, por uma decisão de marketing, JavaScript.

JavaScript e Java são linguagens diferentes. O nome parecido foi escolhido em um momento em que Java estava em evidência, mas as duas linguagens possuem sintaxe, execução e objetivos próprios.

Em 1997, a linguagem foi padronizada pela organização ECMA com o nome ECMAScript. JavaScript é uma implementação conhecida desse padrão. O padrão continua recebendo atualizações. Uma versão marcante foi o ECMAScript 2015, também chamado ES6, que trouxe recursos como `let`, `const`, funções de seta, classes, módulos e promessas.

A linguagem começou nos navegadores, mas hoje também pode ser executada fora deles. O Node.js, por exemplo, permite criar servidores e programas de terminal com JavaScript.

## O papel do JavaScript na web

Uma página web costuma envolver três tecnologias principais:

- **HTML:** define a estrutura e o conteúdo.
- **CSS:** define a aparência e o layout.
- **JavaScript:** define comportamentos e interações.

Um botão, por exemplo, pode ser criado com HTML, receber cores com CSS e executar uma ação com JavaScript.

```html
<button id="botao">Clique aqui</button>

<script>
  const botao = document.querySelector('#botao');

  botao.addEventListener('click', function () {
    alert('O botão foi clicado.');
  });
</script>
```

O método `querySelector` encontra um elemento na página. O método `addEventListener` registra uma função que será executada quando um evento ocorrer.

## Valores e variáveis

Uma variável guarda um valor para que ele possa ser usado depois. Em JavaScript, prefira `const` quando a variável não será reassociada. Use `let` quando o valor precisar mudar.

```javascript
const nome = 'Ana';
let idade = 20;

idade = idade + 1;

console.log(nome);
console.log(idade);
```

`const` impede a troca do valor associado à variável. `let` permite uma nova atribuição. Evite `var` em código novo, porque seu comportamento de escopo pode causar confusão.

### Tipos básicos

JavaScript trabalha com diferentes tipos de valor:

```javascript
const texto = 'Olá, JavaScript';       // string
const quantidade = 3;                  // number
const ativo = true;                    // boolean
const vazio = null;                    // ausência intencional de valor
let indefinido;                        // undefined
```

Para descobrir o tipo de um valor, use `typeof`:

```javascript
console.log(typeof texto);       // string
console.log(typeof quantidade);  // number
console.log(typeof ativo);       // boolean
```

O operador `+` soma números e também pode unir textos:

```javascript
const preco = 25;
const quantidade = 2;
const total = preco * quantidade;

console.log(`Total: R$ ${total}`);
```

O texto entre crases é um template string. Expressões dentro de `${...}` são avaliadas e inseridas no resultado.

## Operadores e comparações

Os operadores permitem calcular valores e comparar informações.

```javascript
const a = 10;
const b = 3;

console.log(a + b);  // soma
console.log(a - b);  // subtração
console.log(a * b);  // multiplicação
console.log(a / b);  // divisão
console.log(a % b);  // resto da divisão
```

Para comparar valores, prefira `===` e `!==`. Eles verificam o valor e o tipo ao mesmo tempo.

```javascript
console.log(10 === 10);    // true
console.log(10 === '10');  // false
console.log(10 !== 5);     // true
console.log(8 > 3);        // true
console.log(2 <= 1);       // false
```

Operadores lógicos combinam condições:

```javascript
const temIngresso = true;
const temIdadePermitida = true;

console.log(temIngresso && temIdadePermitida); // true
console.log(temIngresso || false);             // true
console.log(!temIngresso);                     // false
```

`&&` representa “e”, `||` representa “ou” e `!` inverte um valor booleano.

## Decisões com `if` e `else`

Use `if` quando um trecho de código deve ser executado apenas se uma condição for verdadeira.

```javascript
const nota = 7;

if (nota >= 6) {
  console.log('Aluno aprovado.');
} else {
  console.log('Aluno em recuperação.');
}
```

Para mais de duas possibilidades, use `else if`:

```javascript
const temperatura = 28;

if (temperatura >= 35) {
  console.log('Muito quente.');
} else if (temperatura >= 25) {
  console.log('Quente.');
} else if (temperatura >= 15) {
  console.log('Agradável.');
} else {
  console.log('Frio.');
}
```

Também existe o operador ternário para decisões curtas:

```javascript
const idade = 18;
const mensagem = idade >= 18 ? 'Maior de idade' : 'Menor de idade';

console.log(mensagem);
```

## Repetições com laços

O laço `for` é útil quando sabemos quantas vezes a repetição deve acontecer.

```javascript
for (let numero = 1; numero <= 5; numero++) {
  console.log(`Número: ${numero}`);
}
```

O laço `while` continua enquanto uma condição for verdadeira:

```javascript
let contador = 3;

while (contador > 0) {
  console.log(contador);
  contador--;
}

console.log('Fim da contagem.');
```

Para percorrer uma lista, `for...of` é uma opção simples:

```javascript
const frutas = ['maçã', 'banana', 'laranja'];

for (const fruta of frutas) {
  console.log(fruta);
}
```

## Funções: organizar ações reutilizáveis

Uma função reúne instruções que podem ser chamadas várias vezes. Ela pode receber parâmetros e devolver um resultado.

```javascript
function saudacao(nome) {
  return `Olá, ${nome}!`;
}

const mensagem = saudacao('Marina');
console.log(mensagem);
```

O parâmetro `nome` recebe um valor quando a função é chamada. A palavra `return` devolve o resultado.

Uma função pode receber mais de um parâmetro:

```javascript
function calcularTotal(preco, quantidade) {
  return preco * quantidade;
}

console.log(calcularTotal(12.5, 4));
```

Defina valores padrão quando um argumento for opcional:

```javascript
function apresentar(nome, cidade = 'não informada') {
  return `${nome} mora em ${cidade}.`;
}

console.log(apresentar('Rafael'));
console.log(apresentar('Rafael', 'Recife'));
```

### Funções de seta

A função de seta é uma forma compacta de escrever funções.

```javascript
const dobrar = (numero) => {
  return numero * 2;
};

console.log(dobrar(6));
```

Quando há apenas uma expressão, as chaves e o `return` podem ser omitidos:

```javascript
const triplicar = numero => numero * 3;

console.log(triplicar(4));
```

A forma compacta é útil para funções pequenas. Para regras maiores, um bloco com chaves costuma ser mais legível.

## Arrays e métodos úteis

Um array guarda vários valores em uma única estrutura. Os índices começam em zero.

```javascript
const notas = [7, 8.5, 6, 9];

console.log(notas[0]);       // 7
console.log(notas.length);   // 4
```

Você pode adicionar e remover itens:

```javascript
const tarefas = ['estudar', 'praticar'];

tarefas.push('revisar');
const ultimaTarefa = tarefas.pop();

console.log(tarefas);
console.log(ultimaTarefa);
```

Os métodos `map`, `filter` e `reduce` ajudam a transformar e analisar listas.

```javascript
const numeros = [1, 2, 3, 4, 5];

const dobrados = numeros.map(numero => numero * 2);
const pares = numeros.filter(numero => numero % 2 === 0);
const soma = numeros.reduce((total, numero) => total + numero, 0);

console.log(dobrados); // [2, 4, 6, 8, 10]
console.log(pares);    // [2, 4]
console.log(soma);     // 15
```

- `map` cria uma nova lista com um resultado para cada item.
- `filter` cria uma nova lista apenas com os itens aprovados por uma condição.
- `reduce` combina os itens em um único resultado.

## Objetos: representar dados relacionados

Um objeto reúne propriedades que descrevem uma entidade.

```javascript
const produto = {
  nome: 'Caderno',
  preco: 22.90,
  estoque: 15
};

console.log(produto.nome);
console.log(produto['preco']);
```

Também é possível guardar funções dentro de objetos. Nesse caso, a função é chamada de método.

```javascript
const pessoa = {
  nome: 'João',
  apresentar() {
    return `Meu nome é ${this.nome}.`;
  }
};

console.log(pessoa.apresentar());
```

O `this` aponta para o objeto que chamou o método. Ele permite acessar a propriedade `nome` do próprio objeto.

## Trabalhando com a página: DOM

O DOM é a representação da página que o navegador disponibiliza para o JavaScript. Com ele, o programa pode ler e alterar elementos HTML.

```html
<h1 id="titulo">Título original</h1>
<button id="alterar">Alterar título</button>

<script>
  const titulo = document.querySelector('#titulo');
  const botao = document.querySelector('#alterar');

  botao.addEventListener('click', () => {
    titulo.textContent = 'Título atualizado';
  });
</script>
```

Para criar uma lista a partir de dados, altere o conteúdo de um elemento:

```html
<ul id="lista"></ul>

<script>
  const lista = document.querySelector('#lista');
  const frutas = ['maçã', 'banana', 'uva'];

  lista.innerHTML = frutas
    .map(fruta => `<li>${fruta}</li>`)
    .join('');
</script>
```

Use `textContent` quando o conteúdo vier de uma entrada do usuário. Ele trata o valor como texto. O uso indiscriminado de `innerHTML` com conteúdo externo pode criar problemas de segurança.

## Eventos e formulários

Eventos informam que algo aconteceu, como um clique, uma digitação ou o envio de um formulário.

```html
<form id="formulario">
  <input id="nome" placeholder="Digite seu nome" />
  <button type="submit">Enviar</button>
</form>

<p id="resultado"></p>

<script>
  const formulario = document.querySelector('#formulario');
  const campoNome = document.querySelector('#nome');
  const resultado = document.querySelector('#resultado');

  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    resultado.textContent = `Olá, ${campoNome.value}!`;
  });
</script>
```

`preventDefault()` impede o comportamento padrão do formulário. Assim, o JavaScript pode validar ou processar os dados antes de decidir o que fazer.

## Como a web se comunica: HTTP

Quando o navegador acessa uma página, ele troca mensagens com um servidor. Essa comunicação costuma usar o protocolo HTTP.

O fluxo básico é:

1. O cliente, geralmente o navegador, envia uma requisição.
2. O servidor interpreta a requisição.
3. O servidor devolve uma resposta.
4. O navegador usa a resposta para atualizar a página ou seus dados.

Uma requisição HTTP possui informações como método, endereço, cabeçalhos e, em alguns casos, um corpo.

### Métodos mais comuns

| Método | Uso comum |
| --- | --- |
| `GET` | Ler dados |
| `POST` | Criar um recurso ou enviar dados |
| `PUT` | Substituir um recurso |
| `PATCH` | Atualizar parte de um recurso |
| `DELETE` | Remover um recurso |

O servidor responde com um código de status. Códigos iniciados por `2` indicam sucesso. Códigos iniciados por `4` indicam um problema na requisição ou na autorização. Códigos iniciados por `5` indicam um erro no servidor.

Alguns exemplos são `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `404 Not Found` e `500 Internal Server Error`.

## Fazer requisições com `fetch`

A função `fetch` permite fazer requisições HTTP no navegador e no Node.js moderno. Ela devolve uma `Promise`, que representa um resultado que ficará disponível depois.

```javascript
async function carregarPost() {
  const resposta = await fetch('https://jsonplaceholder.typicode.com/posts/1');

  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }

  const post = await resposta.json();
  console.log(post.title);
}

carregarPost().catch(erro => {
  console.error('Não foi possível carregar o post:', erro.message);
});
```

`async` permite usar `await` dentro da função. `await` espera a conclusão da operação assíncrona. O método `json()` converte o corpo da resposta em um objeto JavaScript.

O `fetch` não rejeita automaticamente a Promise para todos os códigos de erro HTTP. Por isso, verifique `resposta.ok` antes de usar os dados.

### Enviar dados com `POST`

```javascript
async function criarPost() {
  const resposta = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: 'Meu post',
      body: 'Conteúdo do post',
      userId: 1
    })
  });

  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }

  const postCriado = await resposta.json();
  console.log(postCriado);
}

criarPost().catch(console.error);
```

`JSON.stringify` transforma um objeto JavaScript em texto JSON. O cabeçalho `Content-Type` informa ao servidor o formato do corpo enviado.

## Um exemplo completo: lista de tarefas

O exemplo a seguir combina variáveis, arrays, funções, eventos, DOM e armazenamento local. Salve o conteúdo em um arquivo `tarefas.html` e abra-o no navegador.

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Lista de tarefas</title>
</head>
<body>
  <h1>Minhas tarefas</h1>

  <form id="form-tarefa">
    <input id="campo-tarefa" required placeholder="Digite uma tarefa" />
    <button type="submit">Adicionar</button>
  </form>

  <ul id="lista-tarefas"></ul>

  <script>
    const formulario = document.querySelector('#form-tarefa');
    const campoTarefa = document.querySelector('#campo-tarefa');
    const listaTarefas = document.querySelector('#lista-tarefas');

    let tarefas = JSON.parse(localStorage.getItem('tarefas') || '[]');

    function salvarTarefas() {
      localStorage.setItem('tarefas', JSON.stringify(tarefas));
    }

    function renderizarTarefas() {
      listaTarefas.innerHTML = '';

      tarefas.forEach((tarefa, indice) => {
        const item = document.createElement('li');
        item.textContent = tarefa;

        const botaoRemover = document.createElement('button');
        botaoRemover.textContent = 'Remover';
        botaoRemover.addEventListener('click', () => {
          tarefas.splice(indice, 1);
          salvarTarefas();
          renderizarTarefas();
        });

        item.append(' ', botaoRemover);
        listaTarefas.appendChild(item);
      });
    }

    formulario.addEventListener('submit', evento => {
      evento.preventDefault();

      const texto = campoTarefa.value.trim();

      if (texto === '') {
        return;
      }

      tarefas.push(texto);
      campoTarefa.value = '';
      salvarTarefas();
      renderizarTarefas();
    });

    renderizarTarefas();
  </script>
</body>
</html>
```

O `localStorage` guarda dados no navegador. Como os valores são armazenados como texto, o exemplo usa `JSON.stringify` para salvar o array e `JSON.parse` para recuperá-lo.

## Tratamento de erros

Erros podem acontecer por dados inválidos, falhas de rede ou problemas no servidor. Use `try...catch` para tratar uma operação que pode falhar.

```javascript
async function buscarDados() {
  try {
    const resposta = await fetch('https://jsonplaceholder.typicode.com/todos/1');

    if (!resposta.ok) {
      throw new Error(`Servidor respondeu com ${resposta.status}`);
    }

    const dados = await resposta.json();
    console.log(dados);
  } catch (erro) {
    console.error('Falha na operação:', erro.message);
  }
}

buscarDados();
```

Uma boa mensagem de erro informa o que falhou e ajuda a localizar o ponto do problema. Durante o desenvolvimento, `console.log`, `console.table` e `console.error` ajudam a observar os valores do programa.

## Organização em módulos

À medida que um projeto cresce, separe o código em arquivos. Um módulo pode exportar funções, e outro pode importá-las.

Arquivo `matematica.js`:

```javascript
export function somar(a, b) {
  return a + b;
}

export function multiplicar(a, b) {
  return a * b;
}
```

Arquivo `app.js`:

```javascript
import { somar, multiplicar } from './matematica.js';

console.log(somar(2, 3));
console.log(multiplicar(4, 5));
```

Para carregar o módulo no HTML, use `type="module"`:

```html
<script type="module" src="./app.js"></script>
```

Módulos ajudam a dividir responsabilidades e evitam que todo o código fique em um único arquivo global.

## Práticas para escrever JavaScript melhor

- Use nomes que expliquem o propósito da variável ou função.
- Prefira funções pequenas, com uma responsabilidade clara.
- Valide entradas antes de usá-las.
- Use `const` por padrão e `let` quando houver mudança.
- Verifique `resposta.ok` em requisições com `fetch`.
- Evite repetir código. Extraia a parte repetida para uma função.
- Formate o código com indentação consistente.
- Teste casos normais, valores vazios e entradas inesperadas.
- Não coloque senhas ou chaves privadas no JavaScript enviado ao navegador.
- Comente o motivo de uma decisão quando o código não for autoexplicativo.

## Exercícios progressivos

1. Crie uma função que receba uma idade e informe se a pessoa pode votar.
2. Receba uma lista de números e devolva apenas os números maiores que dez.
3. Crie um objeto `livro` com título, autor e ano de publicação.
4. Faça um contador com botões de aumentar, diminuir e zerar.
5. Crie um formulário que valide se o campo de e-mail contém `@`.
6. Use `fetch` para carregar uma lista de posts e mostre os títulos em uma lista HTML.
7. Adicione à lista de tarefas uma opção para marcar tarefas como concluídas.

## Próximos assuntos

Depois destes fundamentos, uma sequência natural de estudo inclui escopo e closures, orientação a objetos, módulos mais avançados, testes automatizados, acessibilidade, segurança web, APIs de servidor, bancos de dados e frameworks de interface.

A base permanece a mesma: entender valores, decisões, repetições, funções, objetos, eventos e comunicação com serviços. Cada recurso mais avançado combina essas ideias em estruturas maiores.

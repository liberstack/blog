# História da Web

A Web transformou a Internet em um espaço de documentos, aplicações e serviços acessíveis pelo navegador. Ela não surgiu de uma única tecnologia. Seu funcionamento depende da combinação entre redes, protocolos, endereços, servidores, navegadores e linguagens como HTML, CSS e JavaScript.

Este capítulo apresenta essa evolução em ordem cronológica e explica os conceitos necessários para entender como a Web chegou ao formato atual.

## Internet e Web não são a mesma coisa

A **Internet** é uma rede mundial de redes. Ela conecta computadores, servidores, celulares e outros dispositivos por meio de protocolos de comunicação.

A **World Wide Web**, ou simplesmente Web, é um dos serviços que funcionam sobre a Internet. Ela usa principalmente HTTP, URLs, HTML e navegadores para publicar e acessar recursos interligados.

Outros serviços também usam a Internet, como:

- e-mail;
- transferência de arquivos;
- chamadas de voz e vídeo;
- jogos online;
- sistemas de nomes de domínio;
- redes privadas e aplicações corporativas.

Uma comparação simples ajuda a separar os conceitos: a Internet é a infraestrutura de comunicação; a Web é um sistema de documentos e aplicações que usa essa infraestrutura.

## As ideias que antecederam a Web

Antes da Web, pesquisadores já buscavam formas de conectar computadores e compartilhar informações entre instituições.

Na década de 1960, projetos de pesquisa começaram a desenvolver redes de comunicação distribuídas. A ARPANET, financiada pela Advanced Research Projects Agency dos Estados Unidos, entrou em operação em 1969 e conectou universidades e centros de pesquisa.

A ARPANET não era a Web. Ela foi uma das redes que contribuíram para a evolução da Internet.

A comunicação entre redes exigia protocolos comuns. TCP/IP tornou-se a base para dividir dados em pacotes, encaminhá-los pela rede e reconstruí-los no destino. A migração da ARPANET para TCP/IP ocorreu em 1983, um marco importante para a formação da Internet moderna.

## Nomes de domínio e endereços

Computadores em uma rede podem ser identificados por endereços numéricos. Como esses endereços são difíceis de memorizar, o sistema de nomes de domínio, chamado DNS, associa nomes legíveis a endereços de rede.

Quando você digita um endereço como `example.com`, o navegador precisa descobrir o endereço associado ao domínio. O DNS participa dessa tradução antes da conexão com o servidor.

O DNS não é a Web. Ele é um serviço de infraestrutura usado pela Web e por outras aplicações.

## A proposta de Tim Berners-Lee

Em 1989, Tim Berners-Lee, pesquisador do CERN, propôs um sistema para facilitar o compartilhamento de informações entre pesquisadores. O problema era prático: diferentes projetos usavam documentos e sistemas difíceis de conectar.

A proposta combinava três ideias principais:

- **HTML:** uma linguagem para estruturar documentos;
- **HTTP:** um protocolo para transferir recursos;
- **URL:** um sistema para identificar onde esses recursos estão.

A combinação permitia criar documentos com links para outros documentos. Em vez de procurar informações apenas em uma estrutura central, uma pessoa poderia seguir conexões entre páginas.

O primeiro servidor Web foi executado em um computador NeXT no CERN. O primeiro navegador criado por Berners-Lee também funcionava como editor de páginas.

A primeira página Web explicava o próprio projeto, incluindo informações sobre o funcionamento da Web e sobre como criar um servidor.

## O primeiro servidor e a expansão pública

A primeira implementação foi desenvolvida no CERN entre 1989 e 1990. Em 1991, a Web começou a ser divulgada para outras instituições.

A decisão de disponibilizar as tecnologias da Web sem cobrança de royalties ajudou a acelerar sua adoção. Pesquisadores, universidades e desenvolvedores puderam criar servidores e navegadores compatíveis.

A Web ainda era simples. As páginas eram principalmente documentos de texto com links. Imagens, formulários, estilos e aplicações interativas foram sendo incorporados depois.

## Como uma página chega ao navegador

Quando você abre uma URL, ocorre uma sequência semelhante a esta:

1. O navegador interpreta o endereço.
2. O DNS encontra o servidor associado ao domínio.
3. O navegador abre uma conexão com o servidor.
4. O cliente envia uma requisição HTTP.
5. O servidor devolve uma resposta.
6. O navegador interpreta o HTML e solicita outros recursos.
7. CSS, JavaScript, imagens e fontes são carregados.
8. O navegador monta e exibe a página.

Uma requisição HTTP pode ser representada assim:

```http
GET /index.html HTTP/1.1
Host: exemplo.com
Accept: text/html
```

A resposta pode ser:

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8

<h1>Olá, Web!</h1>
```

O navegador não recebe apenas uma tela pronta. Ele recebe recursos e interpreta esses recursos para construir a interface.

## Os primeiros navegadores gráficos

O navegador original do CERN era importante para a pesquisa, mas a Web precisava de programas fáceis de usar em diferentes computadores.

Em 1993, o navegador Mosaic ajudou a popularizar a Web. Ele apresentava textos e imagens na mesma página e possuía uma interface mais acessível para o público geral.

A equipe associada ao Mosaic contribuiu depois para a criação do Netscape Navigator. O Netscape se tornou um dos navegadores mais usados na década de 1990.

A popularização dos navegadores aumentou o número de sites, empresas e pessoas conectadas. A Web deixou de ser apenas uma ferramenta acadêmica e passou a receber conteúdo comercial, jornalístico e pessoal.

## A criação do W3C

Em 1994, Tim Berners-Lee fundou o World Wide Web Consortium, conhecido como W3C. O consórcio trabalha com padrões e recomendações para manter a Web interoperável.

Padrões são importantes porque permitem que uma página funcione em diferentes navegadores e sistemas. Sem acordos técnicos, cada navegador poderia interpretar HTML, CSS e APIs de maneira incompatível.

A Web não depende de um único programa. Ela evolui por meio de especificações, implementações de navegadores, servidores e ferramentas criadas por diferentes comunidades.

## HTML, CSS e JavaScript

A experiência Web moderna se apoia em três camadas principais:

- **HTML:** organiza o conteúdo e dá significado aos elementos.
- **CSS:** define apresentação, layout, cores e adaptação a telas.
- **JavaScript:** adiciona comportamento e lógica executada no navegador.

Exemplo básico:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Página simples</title>
  <style>
    body {
      font-family: sans-serif;
      max-width: 40rem;
      margin: 2rem auto;
    }
  </style>
</head>
<body>
  <h1 id="titulo">Página inicial</h1>
  <button id="botao">Alterar título</button>

  <script>
    const titulo = document.querySelector('#titulo');
    const botao = document.querySelector('#botao');

    botao.addEventListener('click', () => {
      titulo.textContent = 'Título atualizado';
    });
  </script>
</body>
</html>
```

O exemplo reúne as três camadas. A separação de responsabilidades torna o código mais fácil de manter e mais acessível.

## A guerra dos navegadores

Durante a segunda metade da década de 1990, Netscape e Internet Explorer disputaram a liderança dos navegadores. A competição acelerou a criação de recursos, mas também gerou incompatibilidades.

Sites precisavam usar soluções diferentes para navegadores específicos. Um código que funcionava em um navegador poderia falhar em outro.

Com o tempo, a adoção de padrões e a evolução de engines de navegador reduziram parte dessas diferenças. Ainda assim, testar em mais de um navegador continua sendo uma prática importante.

## O surgimento do JavaScript

Em 1995, Brendan Eich criou uma linguagem para adicionar comportamento às páginas do Netscape. A linguagem passou por nomes como Mocha e LiveScript antes de receber o nome JavaScript.

JavaScript permitiu responder a eventos, validar formulários, alterar elementos e criar interações sem que toda ação exigisse uma nova página do servidor.

JavaScript e Java são linguagens diferentes. O nome parecido veio de uma decisão de marketing da época.

Em 1997, a linguagem foi padronizada pela ECMA com o nome ECMAScript. O padrão ajudou a organizar a evolução da linguagem e a reduzir diferenças entre implementações.

## A Web dinâmica

As primeiras páginas eram documentos estáticos. Um servidor entregava arquivos prontos. Depois, aplicações passaram a gerar conteúdo de acordo com dados, usuários e requisições.

Um site dinâmico pode:

- consultar um banco de dados;
- autenticar uma pessoa;
- mostrar informações personalizadas;
- processar formulários;
- calcular valores;
- receber pedidos;
- controlar permissões.

O fluxo pode envolver navegador, servidor de aplicação e banco de dados:

```text
navegador -> servidor web -> aplicação -> banco de dados
navegador <- resposta HTTP <- aplicação <- dados
```

Em uma loja virtual, por exemplo, o navegador envia uma solicitação de produtos. A aplicação consulta o banco, organiza os dados e devolve HTML ou JSON.

## Web 2.0 e participação do usuário

No início dos anos 2000, ganhou força a expressão Web 2.0. Ela descrevia serviços mais participativos, nos quais os usuários também criavam e compartilhavam conteúdo.

Blogs, wikis, redes sociais, comentários e plataformas colaborativas mudaram o papel do usuário. A Web deixou de ser apenas um conjunto de páginas publicadas por poucas organizações.

O termo não descreve uma versão formal do protocolo HTTP ou do HTML. Ele resume uma mudança de uso e de modelos de serviço.

## AJAX e interfaces mais interativas

Aplicações passaram a enviar e receber dados sem recarregar a página inteira. Uma técnica que ajudou a popularizar essa experiência foi chamada AJAX, sigla relacionada a requisições assíncronas e XML.

Na prática, o formato JSON tornou-se muito comum. Um navegador pode solicitar dados e atualizar apenas uma parte da interface:

```javascript
async function carregarUsuario() {
  const resposta = await fetch('/api/usuario/42');
  const usuario = await resposta.json();

  document.querySelector('#nome').textContent = usuario.nome;
}
```

Essa abordagem é a base de muitas aplicações de página única e de componentes interativos.

## Web móvel e design responsivo

A popularização dos smartphones mudou a forma como as pessoas acessam a Web. Sites precisaram funcionar em telas pequenas, conexões instáveis e dispositivos com diferentes capacidades.

O design responsivo usa CSS para adaptar o layout:

```css
.container {
  width: min(100% - 2rem, 70rem);
  margin-inline: auto;
}

@media (max-width: 40rem) {
  .menu {
    display: block;
  }
}
```

O desenvolvimento passou a considerar também toque, acessibilidade, consumo de dados, desempenho e uso fora de um computador tradicional.

## HTTPS e segurança

HTTP transmite mensagens entre cliente e servidor. HTTPS adiciona uma camada de proteção usando TLS.

O HTTPS ajuda a:

- criptografar os dados durante o transporte;
- reduzir a possibilidade de alteração das mensagens;
- confirmar a identidade do servidor por meio de certificados.

Um endereço HTTPS não torna uma aplicação automaticamente segura. Ainda são necessários controle de acesso, validação de entradas, proteção de sessões, atualizações e tratamento cuidadoso de dados.

Alguns riscos comuns de aplicações Web são:

- exposição de credenciais;
- injeção de comandos ou consultas;
- cross-site scripting;
- falsificação de requisições;
- configuração incorreta de permissões;
- vazamento de informações.

Segurança deve ser considerada durante o desenvolvimento, não apenas depois da publicação.

## APIs e a Web como plataforma

Uma API Web permite que programas troquem dados por HTTP. Em vez de devolver uma página HTML, o servidor pode devolver JSON:

```json
{
  "id": 42,
  "nome": "Ana",
  "ativo": true
}
```

Uma aplicação JavaScript pode consumir essa API:

```javascript
async function carregarDados() {
  const resposta = await fetch('https://api.exemplo.com/usuarios/42');

  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }

  const usuario = await resposta.json();
  console.log(usuario.nome);
}
```

Aplicativos móveis, sites, sistemas internos e outros serviços podem usar a mesma API. Essa separação permite que a interface e o servidor evoluam com mais independência.

## A Web moderna e o processamento no servidor

Durante muitos anos, o navegador executou grande parte da interface e o servidor entregou documentos. Hoje, a divisão pode variar conforme o projeto.

Algumas aplicações usam renderização no servidor. Outras renderizam no navegador. Muitas combinam as duas estratégias.

Também existem:

- aplicações de página única;
- sites estáticos gerados durante a publicação;
- aplicações com renderização híbrida;
- funções executadas sob demanda;
- serviços distribuídos;
- plataformas de armazenamento e computação em nuvem.

Ferramentas como Node.js permitem executar JavaScript no servidor. Python, PHP, Ruby, Java, Go, C# e outras linguagens também são usadas em aplicações Web.

A escolha depende do problema, da equipe, dos requisitos de desempenho, dos dados e da operação do sistema.

## Bibliotecas, frameworks e ferramentas

A Web atual possui muitas camadas de ferramentas:

- gerenciadores de pacotes;
- bundlers;
- compiladores;
- frameworks de interface;
- frameworks de backend;
- bibliotecas de testes;
- ferramentas de observabilidade;
- serviços de hospedagem;
- bancos de dados;
- sistemas de integração contínua.

Um framework pode acelerar o desenvolvimento, mas não substitui os fundamentos. Quem entende HTML, CSS, JavaScript, HTTP e o modelo cliente-servidor consegue aprender ferramentas diferentes com mais facilidade.

## Acessibilidade e padrões abertos

A Web foi projetada para conectar pessoas e documentos em diferentes dispositivos. Acessibilidade faz parte desse objetivo.

Uma página acessível deve considerar:

- estrutura semântica no HTML;
- navegação por teclado;
- contraste adequado;
- textos alternativos para imagens;
- mensagens compreensíveis;
- foco visível;
- suporte a leitores de tela;
- adaptação a diferentes tamanhos de tela.

Use o elemento HTML adequado para cada função:

```html
<nav aria-label="Menu principal">
  <a href="/inicio">Início</a>
  <a href="/contato">Contato</a>
</nav>
```

Acessibilidade melhora a experiência de pessoas com deficiência e também ajuda usuários em situações como conexão lenta, tela pequena ou ambiente barulhento.

## Privacidade e dados pessoais

Sites e aplicações coletam dados para autenticação, personalização, métricas ou execução de serviços. A coleta deve ter finalidade clara e seguir as regras aplicáveis.

Boas práticas incluem:

- coletar apenas o necessário;
- explicar o uso dos dados;
- proteger dados em trânsito e em repouso;
- limitar o acesso interno;
- definir retenção e descarte;
- não registrar senhas em logs;
- revisar fornecedores e integrações.

No Brasil, a Lei Geral de Proteção de Dados, ou LGPD, estabelece regras para o tratamento de dados pessoais. Os requisitos concretos dependem do contexto da organização e do tratamento realizado.

## Uma linha do tempo resumida

| Período | Marco |
| --- | --- |
| Década de 1960 | Pesquisas sobre redes distribuídas e comunicação entre computadores |
| 1969 | Início da ARPANET |
| 1983 | Adoção do TCP/IP na ARPANET |
| 1989 | Proposta da World Wide Web no CERN |
| 1990 | Desenvolvimento inicial do servidor, navegador e padrões da Web |
| 1991 | Divulgação da Web para outras instituições |
| 1993 | Popularização do navegador Mosaic |
| 1994 | Fundação do W3C e crescimento do uso comercial |
| 1995 | Criação do JavaScript e início do Netscape Navigator |
| 1997 | Padronização do ECMAScript |
| Anos 2000 | Web dinâmica, blogs, colaboração e Web 2.0 |
| Anos 2010 | Expansão móvel, aplicações web e APIs |
| Atualidade | Nuvem, aplicações distribuídas, streaming, IA e experiências multiplataforma |

A linha do tempo simplifica uma história feita de muitos projetos paralelos. Um marco não substitui os demais avanços que permitiram sua adoção.

## O que acontece quando você publica um site

Uma publicação típica envolve várias etapas:

1. Você escreve HTML, CSS e JavaScript.
2. O projeto é versionado com Git.
3. Uma ferramenta cria os arquivos finais.
4. Os arquivos são enviados para um servidor ou plataforma de hospedagem.
5. O DNS aponta o domínio para o serviço.
6. O certificado HTTPS é configurado.
7. O navegador solicita os recursos.
8. Métricas e logs ajudam a observar o funcionamento.

O processo pode ser manual em projetos pequenos ou automatizado com integração contínua e implantação contínua.

## Como estudar a evolução da Web na prática

Uma sequência de exercícios ajuda a conectar história e técnica:

1. Crie uma página HTML com títulos, parágrafos e links.
2. Adicione uma folha CSS e torne a página responsiva.
3. Inclua JavaScript para responder a um clique.
4. Consulte uma API pública e mostre dados na página.
5. Publique o projeto em uma hospedagem estática.
6. Configure um domínio e HTTPS quando necessário.
7. Analise as requisições na aba Network das ferramentas do navegador.
8. Use Git para registrar as etapas do projeto.

Ao abrir as ferramentas do navegador, observe documentos, scripts, estilos, imagens e códigos de status. A aba Network mostra como a página realmente conversa com os servidores.

## A Web continua evoluindo

A história da Web não terminou em uma tecnologia específica. Novos dispositivos, padrões, modelos de negócio e necessidades sociais continuam influenciando seu desenvolvimento.

A base permanece reconhecível: documentos e aplicações identificados por URLs, transferidos por protocolos de rede e interpretados por diferentes clientes. HTML estrutura, CSS apresenta e JavaScript adiciona comportamento, enquanto servidores e APIs conectam dados e serviços.

Entender essa base ajuda a avaliar novas ferramentas sem depender apenas de nomes populares. Frameworks e plataformas mudam com frequência; os fundamentos da Web continuam sendo o ponto de partida.

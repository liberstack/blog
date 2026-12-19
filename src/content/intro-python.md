# Introdução ao Python

Python é uma linguagem de programação conhecida pela sintaxe clara e pela quantidade de tarefas que consegue atender. Ela é usada em automação, análise de dados, inteligência artificial, aplicações web, ferramentas de terminal, educação e desenvolvimento de software.

Este tutorial apresenta Python em uma sequência progressiva. Cada seção acrescenta uma ideia que será usada nas próximas. Os exemplos foram escritos para Python 3.

## Como executar os exemplos

### No terminal

Verifique se o Python está instalado:

```bash
python3 --version
```

Em alguns sistemas, o comando é `python`:

```bash
python --version
```

Crie um arquivo chamado `exemplo.py` e execute-o:

```bash
python3 exemplo.py
```

### No interpretador interativo

Também é possível testar pequenos trechos diretamente no terminal:

```bash
python3
```

Depois, digite uma instrução:

```python
>>> 2 + 3
5
>>> print('Olá, Python!')
Olá, Python!
```

Para sair do interpretador, use `exit()` ou pressione `Ctrl+D` no Linux e no macOS.

## De onde veio o Python

Python foi criado por Guido van Rossum e teve sua primeira versão pública lançada em 1991. O nome vem do grupo britânico de comédia Monty Python, e não do animal.

A linguagem foi projetada para favorecer a legibilidade. Sua estrutura usa indentação para delimitar blocos de código. Isso reduz a quantidade de símbolos necessários e torna a organização visual parte da sintaxe.

Python 2 e Python 3 foram versões diferentes durante vários anos. O suporte oficial ao Python 2 terminou em 2020. Projetos novos devem usar Python 3.

A linguagem é mantida pela comunidade e pela Python Software Foundation. Novos recursos são discutidos por meio de propostas chamadas PEPs, sigla de Python Enhancement Proposals.

## O primeiro programa

A função `print` exibe um valor na tela:

```python
print('Olá, mundo!')
print('Estou aprendendo Python.')
```

O texto fica entre aspas simples ou duplas:

```python
print('Texto com aspas simples')
print("Texto com aspas duplas")
```

Comentários começam com `#` e não são executados:

```python
# Esta linha explica o código abaixo.
print('Código executável')
```

Comentários devem ajudar a entender uma decisão ou uma regra. Evite comentar instruções que já são evidentes pelo nome da função ou da variável.

## Variáveis e tipos de dados

Uma variável associa um nome a um valor. Python identifica o tipo do valor automaticamente.

```python
nome = 'Ana'
idade = 20
altura = 1.68
estudando = True

print(nome)
print(idade)
print(altura)
print(estudando)
```

Os tipos mais comuns no início do estudo são:

```python
texto = 'Python'       # str
quantidade = 10        # int
preco = 19.90         # float
ativo = True           # bool
sem_valor = None       # NoneType
```

Use `type` para descobrir o tipo de um valor:

```python
print(type(texto))       # <class 'str'>
print(type(quantidade))  # <class 'int'>
```

Python diferencia maiúsculas e minúsculas. `nome`, `Nome` e `NOME` são nomes diferentes.

### Conversão de tipos

Dados recebidos do teclado são textos. Converta o valor quando precisar fazer cálculos:

```python
idade_texto = input('Digite sua idade: ')
idade = int(idade_texto)

print(f'No próximo ano você terá {idade + 1} anos.')
```

Algumas conversões comuns são `int`, `float`, `str` e `bool`:

```python
numero = int('42')
preco = float('12.50')
texto = str(2025)
verdadeiro = bool(1)
```

A conversão falha quando o texto não tem um formato compatível. Mais adiante, o tutorial mostra como tratar esse tipo de erro.

## Operadores e expressões

Python possui operadores para cálculos aritméticos:

```python
a = 10
b = 3

print(a + b)   # soma
print(a - b)   # subtração
print(a * b)   # multiplicação
print(a / b)   # divisão com resultado decimal
print(a // b)  # divisão inteira
print(a % b)   # resto da divisão
print(a ** b)  # potência
```

Operadores de comparação produzem `True` ou `False`:

```python
print(10 == 10)  # igualdade
print(10 != 5)   # diferença
print(8 > 3)
print(2 <= 1)
```

Operadores lógicos combinam condições:

```python
tem_ingresso = True
tem_idade_permitida = True

print(tem_ingresso and tem_idade_permitida)
print(tem_ingresso or False)
print(not tem_ingresso)
```

`and` significa “e”, `or` significa “ou” e `not` inverte o valor lógico.

## Decisões com `if`, `elif` e `else`

Python usa dois-pontos e indentação para indicar o bloco de uma condição:

```python
nota = 7

if nota >= 6:
    print('Aluno aprovado.')
else:
    print('Aluno em recuperação.')
```

A indentação faz parte da sintaxe. O padrão mais comum é usar quatro espaços.

Para testar várias faixas, use `elif`:

```python
temperatura = 28

if temperatura >= 35:
    print('Muito quente.')
elif temperatura >= 25:
    print('Quente.')
elif temperatura >= 15:
    print('Agradável.')
else:
    print('Frio.')
```

Condições também podem ser combinadas:

```python
idade = 22
tem_documento = True

if idade >= 18 and tem_documento:
    print('Entrada autorizada.')
else:
    print('Entrada não autorizada.')
```

Python considera alguns valores como falsos em uma condição, como `False`, `None`, `0`, `''` e coleções vazias:

```python
nome = ''

if nome:
    print(f'Nome informado: {nome}')
else:
    print('O nome está vazio.')
```

## Repetições com `for` e `while`

Use `for` para percorrer uma sequência:

```python
frutas = ['maçã', 'banana', 'laranja']

for fruta in frutas:
    print(fruta)
```

A função `range` cria uma sequência de números. O limite final não é incluído:

```python
for numero in range(1, 6):
    print(f'Número: {numero}')
```

O laço `while` continua enquanto uma condição for verdadeira:

```python
contador = 3

while contador > 0:
    print(contador)
    contador -= 1

print('Fim da contagem.')
```

Use `break` para interromper um laço e `continue` para pular para a próxima repetição:

```python
for numero in range(1, 11):
    if numero == 5:
        continue

    if numero == 8:
        break

    print(numero)
```

## Strings e formatação de texto

Strings são sequências de caracteres. Você pode acessar posições e partes do texto:

```python
linguagem = 'Python'

print(linguagem[0])      # P
print(linguagem[-1])     # n
print(linguagem[0:3])    # Pyt
print(len(linguagem))    # 6
```

Strings possuem métodos úteis:

```python
texto = '  Python para iniciantes  '

print(texto.strip())
print(texto.lower())
print(texto.upper())
print(texto.replace('iniciantes', 'todos'))
```

F-strings inserem expressões dentro de um texto:

```python
nome = 'Marina'
idade = 25

mensagem = f'{nome} tem {idade} anos.'
print(mensagem)
```

Também é possível formatar números:

```python
preco = 19.9
print(f'Preço: R$ {preco:.2f}')
```

## Listas e operações comuns

Uma lista guarda vários valores em uma ordem definida. Ela pode ser alterada depois da criação.

```python
notas = [7, 8.5, 6, 9]

print(notas[0])
print(len(notas))

notas.append(10)
notas.remove(6)

print(notas)
```

Você pode ordenar uma lista e verificar se um item existe:

```python
numeros = [4, 1, 8, 2]

numeros.sort()
print(numeros)
print(8 in numeros)
```

### Compreensões de lista

Uma compreensão de lista cria uma lista a partir de uma expressão e, opcionalmente, de uma condição:

```python
numeros = [1, 2, 3, 4, 5]
dobrados = [numero * 2 for numero in numeros]
pares = [numero for numero in numeros if numero % 2 == 0]

print(dobrados)
print(pares)
```

Use esse recurso quando a expressão continuar simples. Se a regra tiver muitas etapas, um laço tradicional pode ser mais claro.

## Tuplas, conjuntos e dicionários

### Tuplas

Tuplas são sequências que normalmente não são alteradas depois de criadas:

```python
coordenada = (10, 20)
print(coordenada[0])
```

Elas são úteis para representar um grupo fixo de valores.

### Conjuntos

Um conjunto, ou `set`, guarda valores únicos:

```python
categorias = {'livros', 'filmes', 'livros'}

print(categorias)
categorias.add('música')
```

O valor repetido aparece apenas uma vez.

### Dicionários

Um dicionário associa chaves a valores. Ele é adequado para representar dados nomeados.

```python
produto = {
    'nome': 'Caderno',
    'preco': 22.90,
    'estoque': 15
}

print(produto['nome'])
print(produto.get('categoria', 'sem categoria'))
```

Você pode alterar, adicionar e percorrer propriedades:

```python
produto['estoque'] = 14
produto['categoria'] = 'papelaria'

for chave, valor in produto.items():
    print(f'{chave}: {valor}')
```

O método `get` permite procurar uma chave sem gerar erro quando ela não existe.

## Funções: organizar regras reutilizáveis

Uma função agrupa instruções que podem ser chamadas várias vezes. Use `def` para defini-la:

```python
def saudacao(nome):
    return f'Olá, {nome}!'

mensagem = saudacao('Ana')
print(mensagem)
```

Uma função pode receber vários parâmetros:

```python
def calcular_total(preco, quantidade):
    return preco * quantidade

print(calcular_total(12.50, 4))
```

Defina valores padrão para parâmetros opcionais:

```python
def apresentar(nome, cidade='não informada'):
    return f'{nome} mora em {cidade}.'

print(apresentar('Rafael'))
print(apresentar('Rafael', 'Recife'))
```

### Anotações de tipo

Anotações tornam a intenção da função mais clara. Python não obriga que os valores sigam essas anotações em tempo de execução.

```python
def dobrar(numero: int) -> int:
    return numero * 2

print(dobrar(6))
```

### Escopo de variáveis

Uma variável criada dentro de uma função normalmente existe apenas dentro dela:

```python
def criar_mensagem():
    mensagem = 'Variável local'
    return mensagem

print(criar_mensagem())
```

Prefira passar dados por parâmetros e devolver resultados com `return`. Isso deixa a função mais previsível e fácil de testar.

## Arquivos e entrada e saída

Use `open` para ler e escrever arquivos. O bloco `with` fecha o arquivo automaticamente:

```python
with open('anotacoes.txt', 'w', encoding='utf-8') as arquivo:
    arquivo.write('Primeira anotação\n')
    arquivo.write('Segunda anotação\n')
```

Para ler o conteúdo completo:

```python
with open('anotacoes.txt', 'r', encoding='utf-8') as arquivo:
    conteudo = arquivo.read()

print(conteudo)
```

Para processar uma linha de cada vez:

```python
with open('anotacoes.txt', 'r', encoding='utf-8') as arquivo:
    for linha in arquivo:
        print(linha.strip())
```

Os modos mais comuns são `r` para leitura, `w` para escrita substituindo o conteúdo e `a` para adicionar ao final.

## Erros e exceções

Uma exceção ocorre quando uma operação não pode ser concluída. Use `try` e `except` para tratar um caso esperado:

```python
try:
    idade = int(input('Digite sua idade: '))
    print(f'Idade informada: {idade}')
except ValueError:
    print('Digite um número inteiro válido.')
```

O bloco `finally`, quando usado, executa independentemente de ocorrer um erro:

```python
try:
    numero = int('10')
except ValueError:
    print('Conversão inválida.')
else:
    print('Conversão concluída.')
finally:
    print('Operação finalizada.')
```

Evite capturar qualquer erro sem necessidade. Tratar exceções específicas ajuda a encontrar problemas reais.

Você também pode criar uma exceção quando uma regra de negócio for violada:

```python
def validar_idade(idade):
    if idade < 0:
        raise ValueError('A idade não pode ser negativa.')

    return idade

try:
    validar_idade(-1)
except ValueError as erro:
    print(erro)
```

## Módulos e pacotes

Um módulo é um arquivo Python que pode ser importado por outro arquivo.

Arquivo `matematica.py`:

```python
def somar(a, b):
    return a + b


def multiplicar(a, b):
    return a * b
```

Arquivo `app.py`:

```python
from matematica import multiplicar, somar

print(somar(2, 3))
print(multiplicar(4, 5))
```

Python também possui uma biblioteca padrão extensa:

```python
from datetime import date
import random

print(date.today())
print(random.randint(1, 10))
```

A instrução `if __name__ == '__main__':` permite executar uma parte do arquivo apenas quando ele for chamado diretamente:

```python
def iniciar():
    print('Programa iniciado.')


if __name__ == '__main__':
    iniciar()
```

Isso evita que o programa seja iniciado automaticamente quando o arquivo for importado por outro módulo.

## Ambientes virtuais e dependências

Um ambiente virtual separa as bibliotecas de um projeto das bibliotecas de outros projetos. Crie um ambiente na pasta do projeto:

```bash
python3 -m venv .venv
```

Ative-o no Linux e no macOS:

```bash
source .venv/bin/activate
```

No Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Depois, uma biblioteca pode ser instalada com `pip`:

```bash
python -m pip install requests
```

Registre as dependências do projeto:

```bash
python -m pip freeze > requirements.txt
```

Para instalar essas dependências em outro ambiente:

```bash
python -m pip install -r requirements.txt
```

Não envie a pasta `.venv` para o repositório. Ela pode ser recriada a partir do arquivo de dependências.

## Como a web se comunica: HTTP

Quando um programa acessa uma página ou uma API, ele troca mensagens com um servidor. Essa comunicação costuma usar o protocolo HTTP.

O fluxo básico é:

1. O cliente envia uma requisição.
2. O servidor interpreta o método, o endereço e os dados.
3. O servidor devolve uma resposta.
4. O programa usa o status e o conteúdo da resposta.

Uma requisição pode conter método, URL, cabeçalhos e corpo. Os métodos mais comuns são:

| Método | Uso comum |
| --- | --- |
| `GET` | Ler dados |
| `POST` | Criar um recurso ou enviar dados |
| `PUT` | Substituir um recurso |
| `PATCH` | Atualizar parte de um recurso |
| `DELETE` | Remover um recurso |

Códigos iniciados por `2` indicam sucesso. Códigos iniciados por `4` indicam um problema na requisição ou na autorização. Códigos iniciados por `5` indicam um erro no servidor.

Alguns exemplos são `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `404 Not Found` e `500 Internal Server Error`.

## Consumir uma API com a biblioteca padrão

A biblioteca `urllib` permite fazer requisições sem instalar dependências externas:

```python
from urllib.request import urlopen
import json

url = 'https://jsonplaceholder.typicode.com/posts/1'

with urlopen(url) as resposta:
    dados = json.load(resposta)

print(dados['title'])
```

O módulo `json` converte dados entre JSON e estruturas Python. Um objeto JSON costuma virar um dicionário, e uma lista JSON vira uma lista Python.

### Enviar dados com `POST`

```python
from urllib.request import Request, urlopen
import json

payload = {
    'title': 'Meu post',
    'body': 'Conteúdo do post',
    'userId': 1
}

requisicao = Request(
    'https://jsonplaceholder.typicode.com/posts',
    data=json.dumps(payload).encode('utf-8'),
    headers={'Content-Type': 'application/json'},
    method='POST'
)

with urlopen(requisicao) as resposta:
    resultado = json.load(resposta)

print(resultado)
```

`json.dumps` transforma um dicionário Python em texto JSON. O método `encode` converte esse texto em bytes para que ele possa ser enviado na requisição.

### Consumir uma API com `requests`

A biblioteca `requests` oferece uma interface mais simples. Depois de instalá-la com `pip`, use-a assim:

```python
import requests

resposta = requests.get(
    'https://jsonplaceholder.typicode.com/posts/1',
    timeout=10
)
resposta.raise_for_status()

post = resposta.json()
print(post['title'])
```

`raise_for_status` gera uma exceção para respostas de erro. O parâmetro `timeout` evita que o programa fique esperando indefinidamente.

Para enviar JSON:

```python
import requests

resposta = requests.post(
    'https://jsonplaceholder.typicode.com/posts',
    json={
        'title': 'Meu post',
        'body': 'Conteúdo do post',
        'userId': 1
    },
    timeout=10
)
resposta.raise_for_status()

print(resposta.json())
```

## Um exemplo completo: lista de tarefas no terminal

O programa a seguir combina entrada de dados, listas, funções, arquivos JSON e tratamento de erros. Salve como `tarefas.py` e execute com Python 3.

```python
import json
from pathlib import Path

ARQUIVO = Path('tarefas.json')


def carregar_tarefas():
    if not ARQUIVO.exists():
        return []

    try:
        return json.loads(ARQUIVO.read_text(encoding='utf-8'))
    except json.JSONDecodeError:
        print('O arquivo de tarefas está inválido. Começando com uma lista vazia.')
        return []


def salvar_tarefas(tarefas):
    texto = json.dumps(tarefas, ensure_ascii=False, indent=2)
    ARQUIVO.write_text(texto, encoding='utf-8')


def listar_tarefas(tarefas):
    if not tarefas:
        print('Nenhuma tarefa cadastrada.')
        return

    for indice, tarefa in enumerate(tarefas, start=1):
        marca = 'x' if tarefa['concluida'] else ' '
        print(f'{indice}. [{marca}] {tarefa["texto"]}')


def adicionar_tarefa(tarefas):
    texto = input('Digite a tarefa: ').strip()

    if not texto:
        print('A tarefa não pode ficar vazia.')
        return

    tarefas.append({'texto': texto, 'concluida': False})
    salvar_tarefas(tarefas)
    print('Tarefa adicionada.')


def concluir_tarefa(tarefas):
    listar_tarefas(tarefas)

    try:
        indice = int(input('Número da tarefa concluída: ')) - 1
        tarefas[indice]['concluida'] = True
        salvar_tarefas(tarefas)
        print('Tarefa concluída.')
    except (ValueError, IndexError):
        print('Escolha um número válido.')


def main():
    tarefas = carregar_tarefas()

    while True:
        print('\n1 - Listar tarefas')
        print('2 - Adicionar tarefa')
        print('3 - Concluir tarefa')
        print('0 - Sair')

        opcao = input('Escolha uma opção: ').strip()

        if opcao == '1':
            listar_tarefas(tarefas)
        elif opcao == '2':
            adicionar_tarefa(tarefas)
        elif opcao == '3':
            concluir_tarefa(tarefas)
        elif opcao == '0':
            print('Até logo!')
            break
        else:
            print('Opção inválida.')


if __name__ == '__main__':
    main()
```

O programa usa `pathlib.Path` para lidar com o caminho do arquivo. O conteúdo é armazenado em JSON, um formato comum para troca de dados entre programas.

## Classes e orientação a objetos

Classes definem estruturas que agrupam dados e comportamentos. Use uma classe quando vários objetos precisarem seguir o mesmo modelo.

```python
class Conta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, valor):
        if valor <= 0:
            raise ValueError('O depósito deve ser positivo.')

        self.saldo += valor

    def consultar_saldo(self):
        return self.saldo


conta = Conta('Marina', 100)
conta.depositar(50)
print(conta.titular)
print(conta.consultar_saldo())
```

`__init__` inicializa um objeto. `self` representa a instância atual. Cada objeto criado a partir da classe pode ter seus próprios valores.

Não é necessário usar classes em todo programa. Funções e estruturas simples costumam ser suficientes para scripts pequenos.

## Testes simples

Testes verificam se o código produz os resultados esperados. Uma forma básica é usar `assert`:

```python
def somar(a, b):
    return a + b


assert somar(2, 3) == 5
assert somar(-1, 1) == 0
```

Se uma afirmação for falsa, Python gera um `AssertionError`. Em projetos maiores, o módulo `unittest` e bibliotecas como `pytest` ajudam a organizar muitos testes.

## Práticas para escrever Python melhor

- Use nomes que expliquem o propósito de variáveis e funções.
- Mantenha a indentação consistente, de preferência com quatro espaços.
- Prefira funções pequenas, com uma responsabilidade clara.
- Valide entradas antes de fazer cálculos ou salvar dados.
- Use `with` para trabalhar com arquivos e outros recursos que precisam ser fechados.
- Trate exceções específicas, em vez de esconder todos os erros.
- Defina `timeout` em requisições de rede.
- Não coloque senhas ou chaves privadas no código-fonte.
- Separe configurações, regras de negócio e entrada e saída quando o projeto crescer.
- Formate o código com ferramentas como Black e verifique problemas com linters.
- Escreva testes para regras importantes e casos de entrada inesperados.

## Exercícios progressivos

1. Crie uma função que receba uma idade e informe se a pessoa pode votar.
2. Receba uma lista de números e devolva apenas os números maiores que dez.
3. Crie um dicionário `livro` com título, autor e ano de publicação.
4. Faça um conversor de temperatura entre Celsius e Fahrenheit.
5. Leia um arquivo de texto e conte quantas palavras ele possui.
6. Consuma uma API pública e mostre os títulos de uma lista de posts.
7. Adicione ao programa de tarefas uma opção para remover tarefas.
8. Crie uma classe `Produto` com nome, preço e método para calcular um desconto.
9. Escreva testes para as funções do programa de tarefas.

## Próximos assuntos

Depois destes fundamentos, uma sequência natural de estudo inclui decoradores, geradores, context managers, programação assíncrona, testes automatizados, bancos de dados, desenvolvimento web, análise de dados e inteligência artificial.

A base permanece a mesma: entender valores, decisões, repetições, funções, coleções, arquivos, exceções e comunicação com serviços. Cada recurso mais avançado combina essas ideias em estruturas maiores.

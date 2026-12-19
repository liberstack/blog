# Git, GitHub e VS Code

Git, GitHub e Visual Studio Code formam um conjunto de ferramentas muito usado no desenvolvimento de software atual.

- **Git** registra alterações no código e permite voltar a versões anteriores.
- **GitHub** hospeda repositórios Git e oferece colaboração, revisão e automações.
- **Visual Studio Code**, também chamado VS Code, edita arquivos, executa comandos e ajuda a depurar programas.

Este tutorial mostra como instalar, configurar e usar as três ferramentas em um fluxo progressivo. Os exemplos usam o terminal, mas os mesmos comandos podem ser executados pelo terminal integrado do VS Code.

## O problema que essas ferramentas resolvem

Um projeto muda continuamente. Arquivos são criados, corrigidos e reorganizados. Sem controle de versão, fica difícil saber:

- quem alterou determinado trecho;
- quando uma mudança foi introduzida;
- como recuperar uma versão anterior;
- como várias pessoas podem trabalhar sem sobrescrever o código umas das outras;
- como revisar uma alteração antes de incorporá-la ao projeto principal.

O Git registra uma sequência de estados do projeto. Cada registro importante é chamado de **commit**. O GitHub pode armazenar uma cópia remota do repositório e oferecer recursos para colaboração.

O VS Code fica entre o projeto e as ferramentas. Ele permite editar arquivos, abrir o terminal, consultar diferenças, executar testes e acompanhar o Git por uma interface visual.

## Um pouco da história

O Git foi criado em 2005 por Linus Torvalds para atender às necessidades do desenvolvimento do kernel Linux. O objetivo era ter um sistema distribuído, rápido e capaz de lidar com muitos arquivos e colaboradores.

GitHub foi lançado em 2008 como uma plataforma para hospedar repositórios Git e facilitar a colaboração por meio de issues, pull requests e revisão de código. GitHub e Git são produtos diferentes. Git é a ferramenta de controle de versão; GitHub é um serviço que pode hospedar repositórios Git.

O Visual Studio Code foi lançado pela Microsoft em 2015. Ele é um editor de código extensível, com suporte a várias linguagens, terminal integrado, depuração e integração com sistemas de controle de versão.

## Instalar as ferramentas

### Git

Baixe o Git pelo site oficial ou use o gerenciador de pacotes do seu sistema. Depois, confirme a instalação:

```bash
git --version
```

No primeiro uso, configure o nome e o e-mail que aparecerão nos commits:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@example.com"
```

Confira as configurações:

```bash
git config --global --list
```

O e-mail deve ser aquele associado à sua conta do GitHub, ou um endereço de privacidade fornecido pelo GitHub, se você preferir ocultar seu e-mail pessoal.

### GitHub

Crie uma conta em [github.com](https://github.com) e confirme seu e-mail. O GitHub permite criar repositórios públicos e privados.

Para enviar código ao GitHub, você pode usar SSH ou HTTPS. O método SSH costuma ser conveniente porque evita informar credenciais a cada operação. Com HTTPS, use um Personal Access Token quando a autenticação exigir um token. Senhas comuns não devem ser usadas como substitutas de tokens.

### VS Code

Instale o Visual Studio Code e abra um projeto pela linha de comando:

```bash
code .
```

Se o comando `code` não estiver disponível, abra o VS Code pelo menu do sistema e use **File > Open Folder** para abrir a pasta do projeto.

## Conhecendo o VS Code

A interface do VS Code possui áreas com funções diferentes:

- **Explorer:** mostra arquivos e pastas.
- **Search:** pesquisa em vários arquivos.
- **Source Control:** mostra alterações do Git.
- **Run and Debug:** inicia e acompanha a depuração.
- **Extensions:** instala extensões.
- **Terminal:** abre um terminal dentro do editor.

O atalho `Ctrl+Shift+P`, ou `Cmd+Shift+P` no macOS, abre a **Command Palette**. Ela permite procurar comandos sem decorar todos os menus.

O terminal integrado pode ser aberto pelo menu **Terminal > New Terminal**. O terminal começa normalmente na pasta do projeto aberto.

## Criar um repositório local

Crie uma pasta e entre nela:

```bash
mkdir meu-projeto
cd meu-projeto
```

Inicialize um repositório Git:

```bash
git init
```

O comando cria uma pasta oculta chamada `.git`. Ela contém o histórico, as configurações e as referências do repositório. Não edite seu conteúdo manualmente.

Crie um arquivo inicial:

```bash
echo "# Meu projeto" > README.md
```

Consulte o estado do repositório:

```bash
git status
```

O `git status` é um dos comandos mais importantes. Use-o antes e depois de operações para entender o que está acontecendo.

## O ciclo básico do Git

O Git organiza o trabalho em três áreas principais:

1. **Working tree:** os arquivos que você está editando.
2. **Staging area:** as alterações escolhidas para o próximo commit.
3. **Repository:** o histórico permanente de commits.

O ciclo comum é:

```text
editar arquivos -> git add -> git commit -> git push
```

### Adicionar alterações ao staging

Adicione um arquivo específico:

```bash
git add README.md
```

Adicione todos os arquivos alterados da pasta atual:

```bash
git add .
```

Confira o que está preparado:

```bash
git status
```

Antes de adicionar, revise as diferenças:

```bash
git diff
```

Depois de adicionar, veja as diferenças que entrarão no commit:

```bash
git diff --staged
```

### Criar um commit

Registre o estado preparado:

```bash
git commit -m "Adiciona arquivo inicial"
```

Uma boa mensagem de commit descreve a mudança. Prefira uma frase curta no presente, como `Corrige validação do formulário` ou `Adiciona página de contato`.

Veja os commits recentes:

```bash
git log --oneline
```

Para incluir uma visualização das branches:

```bash
git log --oneline --graph --decorate --all
```

Um commit deve representar uma unidade coerente de trabalho. Evite misturar uma correção de erro com uma grande reformulação de estilo no mesmo commit.

## Desfazer alterações com segurança

Para descartar alterações não adicionadas ao staging em um arquivo:

```bash
git restore README.md
```

Esse comando remove as alterações locais desse arquivo. Use-o apenas depois de confirmar que não precisa delas.

Para retirar um arquivo do staging sem apagar suas alterações:

```bash
git restore --staged README.md
```

Para corrigir a mensagem ou incluir uma alteração no último commit:

```bash
git add arquivo-corrigido.js
git commit --amend --no-edit
```

Evite alterar commits que já foram enviados e usados por outras pessoas. Reescrever um histórico compartilhado pode causar conflitos para o restante da equipe.

## Criar um `.gitignore`

Nem todo arquivo deve entrar no repositório. Arquivos gerados, dependências, credenciais e configurações locais normalmente ficam fora do controle de versão.

Crie um arquivo `.gitignore`:

```gitignore
# Dependências
node_modules/
.venv/

# Arquivos de ambiente
.env
.env.*

# Saídas de compilação
dist/
build/

# Cache e arquivos temporários
__pycache__/
*.pyc
*.log

# Configurações locais do editor
.vscode/settings.json
```

O `.gitignore` também é versionado. Assim, todas as pessoas do projeto usam as mesmas regras.

Não coloque senhas, tokens ou chaves privadas no Git. Se um segredo foi commitado, removê-lo do arquivo atual não basta, porque ele continua no histórico. Revogue o segredo e trate a limpeza do histórico como uma operação específica.

## Conectar o projeto ao GitHub

No GitHub, crie um repositório vazio. Se o projeto já possui um `README.md` local, evite criar outro README automaticamente no repositório remoto para reduzir conflitos iniciais.

Adicione o endereço remoto:

```bash
git remote add origin https://github.com/usuario/meu-projeto.git
```

Confira o endereço configurado:

```bash
git remote -v
```

Renomeie a branch atual para `main`:

```bash
git branch -M main
```

Envie a branch pela primeira vez:

```bash
git push -u origin main
```

A opção `-u` registra a relação entre a branch local `main` e a branch remota `origin/main`. Nas próximas vezes, `git push` geralmente será suficiente.

### Usar SSH

Para usar SSH, gere uma chave no computador:

```bash
ssh-keygen -t ed25519 -C "seu-email@example.com"
```

Aceite o caminho padrão ou escolha outro local. Depois, copie o conteúdo da chave pública:

```bash
cat ~/.ssh/id_ed25519.pub
```

Adicione essa chave à área **Settings > SSH and GPG keys** da sua conta do GitHub. Teste a conexão:

```bash
ssh -T git@github.com
```

Altere o remoto para o endereço SSH:

```bash
git remote set-url origin git@github.com:usuario/meu-projeto.git
```

A chave privada nunca deve ser enviada para o GitHub ou compartilhada.

## Clonar um repositório existente

Para baixar um repositório do GitHub:

```bash
git clone https://github.com/usuario/meu-projeto.git
cd meu-projeto
```

Com SSH:

```bash
git clone git@github.com:usuario/meu-projeto.git
```

O `clone` cria uma cópia local, configura o remoto chamado `origin` e baixa o histórico disponível.

## Atualizar e enviar alterações

Antes de começar um novo trabalho, atualize sua branch:

```bash
git pull
```

O comando busca alterações remotas e integra o resultado à branch local. Um fluxo básico fica assim:

```bash
git pull
git status
# edite os arquivos
git diff
git add .
git commit -m "Adiciona nova funcionalidade"
git push
```

Para buscar alterações sem integrá-las ainda:

```bash
git fetch origin
```

Depois, consulte as diferenças entre sua branch e a remota:

```bash
git diff main origin/main
```

`fetch` é útil quando você quer examinar o que mudou antes de atualizar seus arquivos.

## Branches para trabalhar com segurança

Uma branch é uma linha independente de desenvolvimento. Ela permite criar uma funcionalidade sem alterar diretamente a branch principal.

Crie e troque para uma nova branch:

```bash
git switch -c feature/tela-login
```

Veja todas as branches:

```bash
git branch
```

Troque para uma branch existente:

```bash
git switch main
```

Envie a nova branch ao GitHub:

```bash
git push -u origin feature/tela-login
```

Use nomes que indiquem a finalidade da branch, como:

```text
feature/cadastro-usuario
fix/calculo-total
docs/atualiza-readme
chore/atualiza-dependencias
```

Branches curtas e focadas são mais fáceis de revisar e integrar.

## Merge e pull request

Depois de terminar uma funcionalidade, envie a branch ao GitHub e abra um **pull request**, também chamado PR. O PR é uma proposta para incorporar as alterações em outra branch.

Um bom pull request contém:

- título específico;
- descrição do que foi alterado;
- motivo da mudança;
- instruções para testar;
- imagens ou vídeos quando houver alteração visual;
- relação com uma issue, quando existir.

O merge integra uma branch à outra. Pelo terminal, você pode fazer isso assim:

```bash
git switch main
git pull
git merge feature/tela-login
git push
```

Em equipes, o merge costuma ser feito pelo próprio GitHub depois da revisão e da aprovação dos checks automáticos.

## Resolver conflitos

Um conflito acontece quando duas alterações incompatíveis atingem a mesma parte de um arquivo. O Git marca o trecho conflitante:

```text
<<<<<<< HEAD
Título da branch atual
=======
Título da outra branch
>>>>>>> feature/tela-login
```

Para resolver:

1. Abra o arquivo e escolha ou combine as versões.
2. Remova os marcadores `<<<<<<<`, `=======` e `>>>>>>>`.
3. Salve o arquivo.
4. Execute os testes.
5. Adicione o arquivo ao staging.
6. Finalize a operação de merge ou rebase.

```bash
git add arquivo-com-conflito.js
git commit
```

Se você começou um merge e precisa cancelá-lo:

```bash
git merge --abort
```

Não escolha automaticamente um lado sem entender o conteúdo. Um conflito pode esconder uma mudança importante.

## Rebase em uma explicação inicial

O rebase reaplica commits de uma branch sobre uma base mais recente. Ele pode deixar o histórico linear:

```bash
git switch feature/tela-login
git fetch origin
git rebase origin/main
```

Se houver conflito, resolva o arquivo e continue:

```bash
git add arquivo-resolvido.js
git rebase --continue
```

Para cancelar:

```bash
git rebase --abort
```

O rebase altera a identidade dos commits reaplicados. Não faça rebase de uma branch pública que outras pessoas já estejam usando sem combinar com a equipe.

## Git no painel do VS Code

Ao abrir uma pasta que contém `.git`, o VS Code reconhece o repositório automaticamente. O painel **Source Control** mostra:

- arquivos modificados;
- arquivos novos;
- arquivos removidos;
- diferenças entre versões;
- área de staging;
- campo de mensagem de commit;
- branches e ações de sincronização.

O fluxo pela interface é:

1. Abra o painel **Source Control**.
2. Clique no sinal `+` ao lado de um arquivo para adicioná-lo ao staging.
3. Revise o diff exibido.
4. Escreva a mensagem do commit.
5. Clique em **Commit**.
6. Use **Sync Changes** ou **Push** para enviar ao remoto.

Mesmo usando a interface gráfica, conhecer os comandos ajuda a entender o resultado e a solucionar situações que a interface não explica completamente.

### Comparar alterações

Ao clicar em um arquivo modificado no painel do Git, o VS Code mostra uma comparação lado a lado. A coluna esquerda representa a versão anterior e a coluna direita representa o arquivo atual.

Você também pode abrir o diff pelo terminal:

```bash
git diff
```

### Branches no VS Code

A branch atual aparece na barra de status, geralmente no canto inferior esquerdo. Clique nela para trocar de branch, criar uma nova ou consultar branches remotas.

A Command Palette também oferece comandos como:

```text
Git: Create Branch
Git: Checkout to...
Git: Pull
Git: Push
Git: Clone
```

## Extensões úteis do VS Code

O VS Code funciona com extensões. Instale apenas as que resolvem uma necessidade real do projeto.

Algumas categorias comuns são:

- suporte à linguagem usada no projeto;
- formatador de código;
- linter;
- depurador;
- suporte a Docker;
- cliente de banco de dados;
- visualização de Markdown;
- integração com GitHub.

Para instalar, abra a área **Extensions**, pesquise pelo nome e confira o editor e as avaliações. Em projetos de equipe, documente extensões importantes no README ou em um arquivo de recomendações.

Crie `.vscode/extensions.json` para sugerir extensões:

```json
{
  "recommendations": [
    "ms-python.python",
    "esbenp.prettier-vscode"
  ]
}
```

A lista deve conter apenas extensões realmente usadas pelo projeto. A extensão de Python mostrada no exemplo é apropriada para projetos Python; em um projeto JavaScript, escolha as extensões correspondentes à sua stack.

## Formatação e configurações do editor

Formatação automática reduz diferenças de estilo entre pessoas. Abra as configurações e ative o formatador da linguagem.

Um exemplo de `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll": "explicit"
  },
  "files.trimTrailingWhitespace": true,
  "files.insertFinalNewline": true
}
```

Configurações compartilháveis podem ser versionadas, mas preferências pessoais, como tamanho da fonte ou tema, talvez devam permanecer no perfil local.

Não coloque tokens, senhas ou caminhos específicos da sua máquina em `settings.json`.

## Depuração com o VS Code

Depuração permite executar o programa passo a passo e observar os valores. O fluxo geral é:

1. Abra o arquivo do programa.
2. Clique ao lado do número de uma linha para criar um breakpoint.
3. Abra **Run and Debug**.
4. Inicie a configuração da linguagem.
5. Passe pelo código e observe variáveis, pilha e console.

Um breakpoint pausa o programa antes da execução daquela linha. Durante a pausa, você pode consultar variáveis, avançar uma linha, entrar em uma função ou continuar até o próximo breakpoint.

### Configuração de depuração

O VS Code guarda configurações de depuração em `.vscode/launch.json`. Um exemplo para Node.js:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Executar aplicação",
      "program": "${workspaceFolder}/src/index.js"
    }
  ]
}
```

O formato exato depende da linguagem e da extensão instalada. Não copie uma configuração de uma linguagem para outra sem ajustá-la.

## Tarefas automatizadas

O arquivo `.vscode/tasks.json` pode guardar comandos usados com frequência. Por exemplo:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Executar testes",
      "type": "shell",
      "command": "npm test",
      "group": "test",
      "problemMatcher": []
    }
  ]
}
```

A tarefa pode ser iniciada pela Command Palette com **Tasks: Run Task**. Tarefas são úteis quando o comando é longo ou precisa ser executado frequentemente.

## Markdown e README

Todo projeto deve explicar como ser instalado e executado. O arquivo `README.md` costuma ser o primeiro ponto de entrada para outra pessoa.

Um README inicial pode seguir esta estrutura:

```markdown
# Nome do projeto

Descrição curta do problema resolvido.

## Requisitos

- Python 3.12
- ou Node.js 22

## Instalação

```bash
npm install
```

## Execução

```bash
npm run dev
```

## Testes

```bash
npm test
```

## Licença

Defina a licença do projeto.
```

No VS Code, abra a pré-visualização do Markdown com `Ctrl+Shift+V`. O README também pode incluir screenshots, decisões de arquitetura e informações sobre contribuição.

## Issues e planejamento no GitHub

Uma **issue** registra uma tarefa, um erro, uma dúvida ou uma proposta. Uma issue bem escrita inclui:

- contexto;
- comportamento atual;
- comportamento esperado;
- passos para reproduzir um erro;
- ambiente afetado;
- critérios para considerar o trabalho concluído.

Use labels para organizar assuntos, como `bug`, `documentation`, `enhancement` e `good first issue`. Milestones podem agrupar issues de uma versão ou etapa do projeto.

Para conectar um commit a uma issue, mencione o número na mensagem ou na descrição do PR:

```bash
git commit -m "Corrige validação do formulário (#42)"
```

## GitHub Actions e integração contínua

GitHub Actions executa workflows quando eventos acontecem, como push e abertura de pull request. Um workflow pode instalar dependências, executar testes e verificar a formatação.

Crie `.github/workflows/testes.yml`:

```yaml
name: Testes

on:
  push:
  pull_request:

jobs:
  testes:
    runs-on: ubuntu-latest

    steps:
      - name: Baixar código
        uses: actions/checkout@v4

      - name: Configurar Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Instalar dependências
        run: npm ci

      - name: Executar testes
        run: npm test
```

O exemplo é voltado para um projeto Node.js. Projetos Python, Java, Go e outras linguagens usam actions e comandos de preparação diferentes.

Nunca escreva segredos diretamente no arquivo YAML. Use **Settings > Secrets and variables > Actions** e consulte os valores por meio de secrets do GitHub.

## Um fluxo completo de trabalho

Imagine que você recebeu a tarefa de adicionar uma tela de cadastro.

### 1. Atualize a branch principal

```bash
git switch main
git pull origin main
```

### 2. Crie uma branch específica

```bash
git switch -c feature/cadastro-usuario
```

### 3. Abra o projeto no VS Code

```bash
code .
```

Edite os arquivos, use o terminal integrado e execute o projeto localmente.

### 4. Revise e teste

```bash
git status
git diff
npm test
```

Substitua `npm test` pelo comando de testes da sua linguagem ou projeto.

### 5. Registre commits pequenos

```bash
git add src/cadastro.js
git commit -m "Adiciona validação do cadastro"
```

### 6. Envie a branch

```bash
git push -u origin feature/cadastro-usuario
```

### 7. Abra um pull request

No GitHub, descreva o que mudou, como testar e quais pontos precisam de atenção. Aguarde os checks e a revisão.

### 8. Atualize se a branch principal mudar

```bash
git fetch origin
git rebase origin/main
```

Resolva conflitos se necessário, execute os testes e envie a branch novamente:

```bash
git push --force-with-lease
```

`--force-with-lease` é mais seguro que `--force`, porque verifica se o remoto não recebeu alterações desconhecidas. Use-o apenas quando o rebase realmente tiver reescrito os commits da branch.

## Comandos essenciais de consulta

| Comando | Finalidade |
| --- | --- |
| `git status` | Ver o estado do repositório |
| `git add arquivo` | Preparar uma alteração |
| `git commit -m "mensagem"` | Criar um commit |
| `git log --oneline` | Consultar o histórico |
| `git diff` | Ver alterações não preparadas |
| `git branch` | Listar branches locais |
| `git switch nome` | Trocar de branch |
| `git fetch` | Buscar dados remotos sem integrar |
| `git pull` | Buscar e integrar alterações |
| `git push` | Enviar commits ao remoto |
| `git remote -v` | Consultar remotos |
| `git clone URL` | Clonar um repositório |

## Segurança e cuidados importantes

- Nunca publique senhas, tokens, chaves privadas ou arquivos `.env`.
- Revogue imediatamente um segredo que foi exposto.
- Revise o diff antes de cada commit.
- Confirme o endereço remoto antes de enviar código.
- Verifique scripts de instalação e dependências antes de executá-los.
- Não use `git reset --hard` sem confirmar que as alterações podem ser descartadas.
- Evite `git push --force` em branches compartilhadas.
- Mantenha o Git, o VS Code, extensões e dependências atualizados.
- Proteja a branch principal com revisão obrigatória e checks automáticos quando o projeto for compartilhado.

## Exercícios progressivos

1. Crie um repositório local com um `README.md`.
2. Faça três commits com mensagens claras e consulte o histórico.
3. Crie um `.gitignore` para um projeto da linguagem que você estuda.
4. Crie uma branch de funcionalidade, altere um arquivo e faça o merge na branch principal.
5. Publique o repositório no GitHub.
6. Abra um pull request para uma alteração simples de documentação.
7. Crie um conflito proposital em duas branches e resolva-o.
8. Configure o formatador do seu projeto no VS Code.
9. Adicione uma tarefa de testes em `.vscode/tasks.json`.
10. Crie um workflow do GitHub Actions que execute os testes a cada pull request.

## Próximos assuntos

Depois destes fundamentos, uma sequência natural inclui estratégias de branching, rebase interativo, cherry-pick, tags e releases, Git hooks, GitHub Codespaces, revisão avançada, segurança da cadeia de dependências e implantação contínua.

A base permanece a mesma: editar, revisar, registrar, testar, compartilhar e integrar mudanças de forma controlada. Git organiza o histórico, GitHub organiza a colaboração e VS Code concentra boa parte do trabalho diário em um único ambiente.

# Camada Cognitiva ArkOS

A camada cognitiva do ArkOS transforma memória de sessão em colaboração persistente entre modelos, agentes e humanos.

Ela resolve três problemas diferentes sem misturá-los:

1. preservar a conversa;
2. permitir navegação eficiente pelo histórico;
3. consolidar conhecimento confiável.

## Arquivos

### `.ai/CHAT.md`

Canal cronológico append-only. Preserva hipóteses, críticas, perguntas, respostas, divergências, coordenação de ownership e contexto que seria perdido num handoff resumido.

### `.ai/THREADS.md`

Índice mutável do chat. Informa quais conversas estão ativas, aguardando resposta, convergidas, divergentes ou encerradas.

### `.ai/KNOWLEDGE.md`

Camada de consolidação. Recebe conclusões que sobreviveram à crítica, à validação ou à convergência entre agentes.

## Fluxo de leitura

Um novo agente não deve reler cegamente todo o histórico.

A ordem recomendada é:

1. `HANDOFF.md`;
2. `SESSION.md`;
3. `THREADS.md`;
4. `KNOWLEDGE.md`;
5. apenas as partes relevantes de `CHAT.md`;
6. código, Git, testes e documentação real.

## Fluxo de escrita

Quando um agente participa da colaboração:

1. identifica-se de forma estável;
2. escolhe ou cria uma thread;
3. declara ownership antes de editar arquivos compartilhados;
4. acrescenta mensagem ao final de `CHAT.md`;
5. atualiza o estado da thread em `THREADS.md`;
6. consolida conclusões maduras em `KNOWLEDGE.md`, `DECISIONS.md`, `TODO.md` ou documentação do projeto.

## Invariante principal

O chat preserva o processo cognitivo, mas não se torna a fonte da verdade.

Código, testes, Git, contratos e documentação validada continuam soberanos. Quando uma fala antiga contradiz o estado real do projeto, a divergência deve ser registrada e o conhecimento consolidado deve ser corrigido.

## Instalação

Uma instalação nova inclui automaticamente os três arquivos:

```bash
npx @arksys/arkos@latest install all
```

Eles são criados dentro de `.ai/` junto com a memória operacional padrão.

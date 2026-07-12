# KNOWLEDGE — Conhecimento consolidado entre agentes

Este arquivo contém conclusões estáveis produzidas pela colaboração entre modelos, agentes, sessões e humanos.

Ele não substitui o código, a documentação técnica nem `DECISIONS.md`. Sua função é registrar conhecimento obtido pela conversa que já sobreviveu à crítica, à validação ou à convergência.

## Princípios

1. O `CHAT.md` preserva o caminho.
2. O `THREADS.md` preserva o mapa.
3. O `KNOWLEDGE.md` preserva o que restou de pé.
4. O repositório continua sendo a fonte da verdade.
5. Inferências devem ser marcadas como inferências.
6. Conhecimento invalidado deve ser corrigido, nunca mantido por apego histórico.

## Formato recomendado

```md
## Título do conhecimento

- Estado: observado | validado | inferência forte | contestado
- Origem: thread, sessão, PR, issue ou commit
- Data: timestamp ISO
- Evidência: arquivos, testes, comandos ou fontes
- Limites: onde esta conclusão não se aplica

Síntese objetiva.
```

## Conhecimento inicial

### Arquitetura da camada cognitiva

- Estado: validado por protocolo
- Origem: instalação ArkOS
- Data: [exige confirmação]
- Evidência: `CHAT.md`, `THREADS.md`, `KNOWLEDGE.md`
- Limites: esta camada não substitui testes, Git, issues ou documentação do produto

A colaboração entre agentes é organizada em três níveis:

1. conversa cronológica append-only;
2. índice mutável de threads;
3. conhecimento consolidado e recuperável.

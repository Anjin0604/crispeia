# Crispeia — IA pessoal sem backend próprio

Aplicação estática para GitHub Pages. A conversa principal usa a API pública OpenAI-compatible do AI Horde, processada por máquinas de voluntários. Também oferece um modelo local WebLLM/WebGPU como alternativa.

## Recursos
- Chat online gratuito via AI Horde, sem chave obrigatória (acesso anônimo).
- Lista dinâmica dos modelos que possuem workers online.
- Chave pessoal opcional do AI Horde, guardada apenas no armazenamento local do navegador.
- Alternativa de IA local Llama 3.2 1B via WebGPU.
- Histórico e memória no armazenamento local do navegador.

## Privacidade e disponibilidade
No modo AI Horde, as mensagens são enviadas pela internet e processadas por workers voluntários. Não envie senhas, documentos, dados bancários, prontuários ou outras informações sensíveis. O acesso anônimo tem prioridade baixa e pode sofrer filas, limites ou indisponibilidade. Os modelos disponíveis mudam; não há garantia de um modelo específico nem de ausência de filtros. A Crispeia não controla os modelos nem os operadores dos workers.

No modo local, as mensagens são processadas no navegador, mas o modelo precisa ser baixado na primeira utilização.

## Publicar
1. Abra **Settings → Pages** no repositório.
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha **main** e **/(root)** e salve.
4. Aguarde o GitHub publicar e abra o endereço exibido nessa tela.

## Limitações
- Sem backend próprio ou sincronização entre dispositivos.
- AI Horde depende de workers voluntários, fila e limites do serviço.
- Histórico, memória e chave pessoal ficam neste navegador e podem ser apagados ao limpar os dados.
- O modelo local 1B tem capacidade inferior a modelos grandes em nuvem.


## Nexo Gestão (módulo local)

Acesse o módulo em [`/nexo/`](./nexo/). Ele oferece cadastro de clientes, orçamentos, ordens de serviço, lançamentos financeiros, relatórios e backup local. O módulo não chama APIs externas e mantém os dados no IndexedDB do navegador. Não há sincronização entre dispositivos.

**Importante:** o Nexo é um protótipo local-first para desenvolvimento e avaliação. O GitHub Pages não pode ser usado como hospedagem gratuita de um SaaS comercial ou e-commerce. Consulte [os limites oficiais do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) antes de qualquer uso comercial.

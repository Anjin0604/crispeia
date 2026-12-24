# Arquitetura da Crispeia

- Frontend estático hospedável no GitHub Pages.
- Motor online: API OpenAI-compatible do AI Horde em `https://oai.aihorde.net/v1`.
- Motor local opcional: WebLLM com WebGPU.
- Histórico, memória e chave pessoal opcional do AI Horde ficam no localStorage do navegador.
- Não existe backend próprio nem segredo de API embutido no código.

O AI Horde é um serviço público operado com workers voluntários. As mensagens do modo online saem do dispositivo e são processadas por esses workers. Acesso anônimo tem menor prioridade. A lista de modelos é consultada dinamicamente em `GET /models`.

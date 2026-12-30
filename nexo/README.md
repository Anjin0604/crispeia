# Nexo Gestão dentro da Crispeia

Módulo de gestão local, sem backend e sem integração com serviços externos.

## Abrir
Com GitHub Pages habilitado na raiz do repositório, acesse:
`https://anjin0604.github.io/crispeia/nexo/`

## Recursos da primeira versão
- Cadastro, edição e exclusão de clientes.
- Orçamentos com status.
- Ordens de serviço.
- Entradas e saídas financeiras.
- Painel e resumo.
- Exportação CSV e backup/restauração JSON.
- Armazenamento IndexedDB no navegador.

## Arquitetura strict
O módulo não chama APIs externas, não usa fontes externas, não possui backend e não transmite registros. Os dados ficam no navegador/dispositivo que os criou. Não existe sincronização entre dispositivos ou usuários.

## Limitações importantes
- Limpar os dados do navegador pode apagar os registros; faça backups frequentes.
- O armazenamento local não é adequado para dados altamente sensíveis nem para uma operação multiusuário.
- Esta é uma versão inicial para avaliação e uso local. GitHub Pages não pode ser usado como hospedagem gratuita de um SaaS comercial ou e-commerce; consulte os limites oficiais do GitHub Pages antes de qualquer lançamento comercial.

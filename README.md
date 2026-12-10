# CEP & Etiqueta Rápida — versão React

Aplicação web para consultar endereços a partir do CEP e gerar uma etiqueta de entrega pronta para copiar ou compartilhar. Esta versão representa a migração do Projeto Incremental 2, originalmente desenvolvido com HTML, CSS e JavaScript puro, para uma aplicação baseada em componentes React.

## Aplicação publicada

> Preencher este campo depois da publicação:
>
> **Link:** https://cep-etiqueta-rapida-pavan.vercel.app/

## Tecnologias utilizadas

- React 19 — construção da interface com componentes e estado.
- Vite 8 — servidor de desenvolvimento e geração da versão de produção.
- JavaScript (ES Modules).
- CSS — layout responsivo e identidade visual.
- API ViaCEP — consulta de endereços.
- LocalStorage — persistência do histórico recente no navegador.
- Clipboard API — cópia da etiqueta.
- Web Share API — compartilhamento nativo, quando disponível no navegador.

## Funcionalidades

1. Consulta de CEP pela API ViaCEP.
2. Formatação e validação do CEP digitado.
3. Exibição do logradouro, bairro, município, UF e CEP.
4. Inclusão de número e complemento na etiqueta.
5. Geração automática do texto da etiqueta conforme os campos são alterados.
6. Histórico das cinco últimas consultas, persistido no LocalStorage.
7. Cópia da etiqueta usando a Clipboard API.
8. Compartilhamento usando a Web Share API, quando suportada.
9. Mensagens de carregamento e erro.
10. Interface responsiva para diferentes tamanhos de tela.

## Como executar localmente

### Requisitos

- Node.js 20.19 ou superior.
- npm (instalado junto com o Node.js).

### Instalação

No terminal, entre na pasta do projeto e instale as dependências:

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local para abrir a aplicação no navegador.

### Build de produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

Para visualizar localmente a versão de produção:

```bash
npm run preview
```

## Organização do projeto

```text
cep-etiqueta-rapida-react/
├── public/
├── src/
│   ├── components/
│   │   ├── BuscaCep.jsx
│   │   ├── EspacoPublicidade.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Historico.jsx
│   │   ├── Instrucoes.jsx
│   │   └── ResultadoEtiqueta.jsx
│   ├── services/
│   │   └── cepService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Migração do JavaScript puro para React

| Implementação original | Implementação React |
|---|---|
| `document.getElementById` e atualização manual do conteúdo | Componentes React e renderização declarativa |
| `addEventListener` | Eventos declarados nas propriedades, como `onClick`, `onChange` e `onSubmit` |
| Valores mantidos em variáveis e campos do DOM | Estados com `useState` |
| `innerHTML` e criação manual de elementos | Renderização de listas com `map` e propriedade `key` |
| Busca iniciada por função assíncrona | Serviço `buscarEnderecoPorCep` com `async/await` |
| Carregamento do histórico na inicialização | `useEffect` para recuperar dados do LocalStorage |
| Atualização manual do texto da etiqueta | `useMemo` para derivar o texto dos estados atuais |
| Temporizador para feedback da cópia | `useEffect` com limpeza do temporizador |

## Componentes

- **Header:** título e apresentação da aplicação.
- **BuscaCep:** campo controlado de CEP, envio do formulário, carregamento e mensagem de erro.
- **ResultadoEtiqueta:** campos de número e complemento, prévia da etiqueta e ações de copiar e compartilhar.
- **Historico:** lista das últimas consultas e seleção de um CEP já pesquisado.
- **EspacoPublicidade:** área reservada para publicidade.
- **Instrucoes:** orientações de utilização.
- **Footer:** identificação do autor.

O componente `App` concentra o estado compartilhado e conecta os componentes por propriedades (props) e funções de callback. As chamadas à API foram separadas em `src/services/cepService.js`.

## Observações sobre recursos do navegador

- A Clipboard API e a Web Share API dependem do suporte do navegador e, normalmente, de um contexto seguro (HTTPS ou ambiente local). O compartilhamento nativo não está disponível em todos os navegadores.
- O histórico fica armazenado localmente no navegador e no dispositivo em que a aplicação é utilizada.
- A consulta depende da disponibilidade da API pública ViaCEP e de conexão com a internet.

## Publicação

A pasta de saída da publicação é `dist/`. A aplicação pode ser publicada em serviços compatíveis com sites estáticos, como Vercel ou Netlify, usando `npm run build` como comando de build e `dist` como diretório de saída.

Depois da publicação, substitua o endereço provisório da seção **Aplicação publicada** pelo link público definitivo. Antes da entrega, teste o endereço em uma janela anônima do navegador.

## Autor

Gabriel Pavan Wesling

## Licença

Este projeto está licenciado sob os termos da licença MIT. Consulte o arquivo [LICENSE](./LICENSE).

# Clínica Equilíbrio Vital — Site institucional

Site institucional da Clínica Equilíbrio Vital (Parauapebas – PA), com apresentação da clínica, especialidades, serviços, equipe, galeria de fotos reais, localização e agendamento pelo WhatsApp.

Tecnologias: React, TypeScript, Vite e Tailwind CSS. Não há banco de dados, login ou painel administrativo.

---

## 1. Estrutura do projeto

```
src/
├── config/clinica.ts     ← ARQUIVO CENTRAL: telefone, endereço, especialidades, profissionais, galeria, redes
├── lib/whatsapp.ts       ← monta os links do WhatsApp com as mensagens personalizadas
├── components/           ← cabeçalho, rodapé, botão flutuante, cabeçalhos de seção
├── sections/             ← Hero, Sobre, Especialidades, Serviços, Profissionais, Espaço, Contato
├── pages/                ← página inicial e política de privacidade
├── index.css             ← cores, tipografia e animações
└── main.tsx / App.tsx    ← inicialização e rotas
public/
├── images/               ← logo e fotografias reais da clínica
├── favicon.png           ← ícone do navegador (gerado a partir da logo)
├── robots.txt            ← regras para buscadores
└── sitemap.xml           ← mapa do site para buscadores
_redirects / _headers     ← regras do Cloudflare Pages (rotas e cache)
```

Para atualizar informações, edite **somente** `src/config/clinica.ts`. Os campos marcados com `[PENDENTE: ...]` precisam ser preenchidos com os dados oficiais.

---

## 2. Executar no Windows

Pré-requisito: instale o **Node.js 20 ou superior** em <https://nodejs.org> (versão LTS). Depois disso:

1. Extraia a pasta do projeto, por exemplo em `C:\sites\clinica-equilibrio-vital`.
2. Abra o **Prompt de Comando** ou o **PowerShell** dentro da pasta do projeto (no Explorador de Arquivos, clique na barra de endereço, digite `cmd` e pressione Enter).
3. Instale as dependências (só na primeira vez):
   ```bat
   npm install
   ```
4. Inicie o modo de desenvolvimento:
   ```bat
   npm run dev
   ```
5. Abra no navegador o endereço exibido, normalmente <http://localhost:5173>.

Para gerar a versão de produção e testá-la localmente:

```bat
npm run build
npm run preview
```

A versão final fica na pasta `dist/`.

---

## 3. Publicar no Cloudflare Pages (com o domínio do Registro.br)

O domínio `equilibriovitalclinica.com.br` continua registrado no Registro.br. Não é preciso movê-lo: basta apontar o `www` para o Cloudflare Pages.

**Passo 1 — Gerar a versão final**

```bat
npm install
npm run build
```

A pasta `dist/` é o site pronto para publicar.

**Passo 2 — Criar a conta e o projeto no Cloudflare**

1. Acesse <https://dash.cloudflare.com/sign-up> e crie uma conta gratuita.
2. No painel, vá em **Workers & Pages → Create → Pages → Upload assets**.
3. Dê o nome `equilibrio-vital` e clique em **Create project**.
4. Arraste a pasta `dist/` para a área de upload e clique em **Deploy site**.
5. Ao final, o Cloudflare mostra um endereço provisório no formato `equilibrio-vital.pages.dev`. Abra e confira o site.

**Passo 3 — Vincular o domínio ao projeto**

1. No projeto, vá em **Custom domains → Set up a custom domain**.
2. Digite `www.equilibriovitalclinica.com.br` e clique em **Continue**.
3. O Cloudflare mostra um registro **CNAME** para `www` apontando para `equilibrio-vital.pages.dev`. Anote esse valor.

**Passo 4 — Criar o registro DNS no Registro.br**

1. Acesse <https://registro.br> e faça login.
2. Vá em **Meus domínios** e clique em `equilibriovitalclinica.com.br`.
3. Abra a opção **DNS** e depois **Editar zona**.
4. Adicione um registro do tipo **CNAME**, com nome `www` e destino `equilibrio-vital.pages.dev`.
5. Salve. A propagação costuma levar de alguns minutos a algumas horas.

**Passo 5 — Confirmar**

Volte ao Cloudflare, em **Custom domains**, e aguarde o status **Active**. O HTTPS é emitido automaticamente pelo Cloudflare.

**Atualizações futuras:** repita o `npm run build` e envie a nova pasta `dist/` em **Create deployment** (ou conecte um repositório GitHub para publicar automaticamente).

**Observação sobre o domínio sem `www`:** o Registro.br não aponta o domínio raiz (`equilibriovitalclinica.com.br`) para o Cloudflare Pages. Se quiser que ele também funcione, use o recurso de redirecionamento do próprio Registro.br, enviando para `https://www.equilibriovitalclinica.com.br`.

---

## 4. Como atualizar o conteúdo

Todos os dados editáveis estão em `src/config/clinica.ts`:

| O que mudar | Onde |
|---|---|
| Número do WhatsApp | `whatsappNumero` (formato: 55 + DDD + número, só dígitos) |
| Endereço | `endereco` |
| Instagram | `instagram` (deixe `""` para ocultar) |
| Horário de funcionamento | `horario` |
| Textos institucionais | `historia`, `missao`, `visao`, `valores`, `compromisso` |
| Especialidades | array `especialidades` |
| Serviços | array `servicos` |
| Profissionais | array `profissionais` (campos com foto `null` mostram um ícone provisório) |
| Fotos da galeria | array `galeria` (arquivos em `public/images/`) |

Para trocar uma fotografia, substitua o arquivo em `public/images/` mantendo o mesmo nome, ou ajuste o caminho no array `galeria`.

---

## 5. SEO, privacidade e domínio

Antes da publicação definitiva, substitua o domínio provisório `https://www.equilibriovitalclinica.com.br` nestes arquivos:

- `index.html` (canonical, Open Graph e dados estruturados)
- `public/sitemap.xml`
- `public/robots.txt`
- `src/config/clinica.ts` (`siteUrl`)

Também é necessário:

- Revisar a **política de privacidade** (`src/pages/PoliticaPrivacidade.tsx`) com a clínica e com profissional jurídico. O texto é um modelo inicial alinhado à LGPD e está marcado como pendente.
- Confirmar se a clínica usa ferramentas de análise (como Google Analytics). Se usar, a política de privacidade precisa ser atualizada.
- Não incluir depoimentos, avaliações ou resultados sem comprovação. O site não contém nenhum.

---

## 6. Testes realizados

Verificações feitas antes da entrega, com navegador Chrome em modo automatizado:

- Build de produção concluído sem erros; lint sem alertas.
- Larguras testadas: 360, 390, 430, 768, 1024 e 1440 px. Sem rolagem horizontal, sem elementos que ultrapassam a tela, sem imagens quebradas.
- Menu mobile: abre, fecha ao escolher uma seção, fecha com a tecla Esc.
- Galeria: abre a foto ampliada, navega com as setas, fecha com Esc.
- Links: 11 botões de WhatsApp com o número oficial e mensagens codificadas; todas as âncoras internas têm destino.

Antes de publicar, recomenda-se um teste manual em um celular real e no Safari (iPhone), pois os testes automatizados usam apenas o Chrome.

---

## 7. Informações pendentes

- [ ] Nomes, formações, registros profissionais e fotos da equipe
- [ ] Textos de história, missão, visão, valores e compromisso com os pacientes
- [ ] Horário de funcionamento
- [ ] Instagram oficial (opcional)
- [x] Domínio definitivo do site (www.equilibriovitalclinica.com.br)
- [ ] Revisão jurídica da política de privacidade
- [ ] Confirmação sobre ferramentas de análise de acesso
- [ ] Logotipo em arquivo vetorial ou PNG com fundo transparente de alta resolução (a logo atual foi recortada da imagem enviada)

---

Scripts disponíveis: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`.

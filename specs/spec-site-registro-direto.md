# SPEC — Site Institucional / Landing Page — Registro Direto
**Versão:** 1.0  
**Data:** 30/11/2026  
**Autor:** Analista de Requisitos Sênior (IA)  
**Status:** Rascunho para Validação  

---

## 1. Visão Geral

Site institucional com estratégia de landing page de alta conversão para a **Registro Direto**, empresa de Pablo Henrique especializada em proteção e registro de marcas junto ao INPI. O site deve transmitir autoridade jurídica, credibilidade corporativa e segurança, convertendo visitantes em leads via WhatsApp e formulário de consulta gratuita de viabilidade de marca. Design inspirado no estilo Vanguard (corporativo, tecnológico, escuro).

---

## 2. Contexto e Problema

**Situação Atual (AS-IS):** A Registro Direto não possui presença digital estruturada. Empresários que precisam proteger suas marcas têm dificuldade em encontrar um profissional confiável e acessível para conduzir o processo no INPI.

**Problema:** Sem um site profissional, a empresa perde oportunidades de captar leads qualificados via busca orgânica (Google) e não consegue demonstrar autoridade e segurança jurídica de forma escalável.

**Oportunidade:** Criar uma presença digital que eduque o empresário sobre a importância do registro de marca, capture leads através de uma consulta gratuita de viabilidade e posicione a Registro Direto como referência no segmento.

---

## 3. Objetivos

- **OBJ-01**: Gerar leads qualificados via formulário de consulta de viabilidade de marca e WhatsApp
- **OBJ-02**: Transmitir autoridade, credibilidade e segurança jurídica ao visitante
- **OBJ-03**: Educar o empresário sobre a importância do registro de marca (conteúdo SEO)
- **OBJ-04**: Ranquear para palavras-chave estratégicas no Google (SEO Nacional)
- **OBJ-05**: Garantir experiência mobile-first com carregamento ultra-rápido (Core Web Vitals)

---

## 4. Atores / Usuários

| Ator | Descrição | Ações esperadas |
|------|-----------|-----------------|
| Visitante / Empresário | Pessoa Física ou Jurídica que quer proteger sua marca | Consultar viabilidade, ler conteúdo, entrar em contato via WhatsApp ou formulário |
| Pablo Henrique (Admin) | Proprietário da Registro Direto | Receber leads, gerenciar conteúdo do blog, atualizar informações |
| Google Bot / Crawlers | Mecanismos de busca | Indexar páginas, ler dados estruturados (Schema.org) |

---

## 5. Requisitos Funcionais

### 5.1 Home / Landing Page de Alta Conversão

- **RF-01** [OBRIGATÓRIO]: Hero Section com headline de impacto, subheadline e CTA primário para WhatsApp
- **RF-02** [OBRIGATÓRIO]: Formulário de consulta rápida de viabilidade de marca em destaque (campo para nome da marca + botão de envio)
- **RF-03** [OBRIGATÓRIO]: Seção de métricas de credibilidade (marcas registradas, tempo de atuação, processos acompanhados)
- **RF-04** [OBRIGATÓRIO]: Seção de serviços com cards ou blocos para cada serviço oferecido
- **RF-05** [OBRIGATÓRIO]: Seção de depoimentos / prova social (estrutura preparada, conteúdo a inserir)
- **RF-06** [OBRIGATÓRIO]: CTA secundário ao longo da página direcionando para WhatsApp
- **RF-07** [DESEJÁVEL]: Animações sutis de entrada (scroll reveal) para engajamento visual

### 5.2 Sobre Nós

- **RF-08** [OBRIGATÓRIO]: Texto institucional com história da Registro Direto, missão e compromisso
- **RF-09** [OBRIGATÓRIO]: Destaque para o slogan: "Cuidando do bem mais precioso da sua empresa. Sua marca protegida de verdade."
- **RF-10** [DESEJÁVEL]: Foto ou ilustração do profissional / equipe (espaço reservado)

### 5.3 Serviços / Etapas do Registro

- **RF-11** [OBRIGATÓRIO]: Explicação clara do passo a passo (Pesquisa → Protocolo → Acompanhamento → Concessão)
- **RF-12** [OBRIGATÓRIO]: Detalhamento de cada serviço:
  - Pesquisa de Viabilidade de Marca
  - Registro de Marca (PF e PJ)
  - Monitoramento e Defesa da Marca
  - Consultoria Jurídica em Propriedade Intelectual
- **RF-13** [DESEJÁVEL]: Ícones ou ilustrações representativas de cada etapa

### 5.4 Blog / Conteúdo Educativo

- **RF-14** [OBRIGATÓRIO]: Estrutura de listagem de artigos com título, resumo, data e imagem
- **RF-15** [OBRIGATÓRIO]: Página individual de artigo com SEO otimizado (title, meta description, headings, schema Article)
- **RF-16** [DESEJÁVEL]: Sistema de categorias e tags para organização do conteúdo

### 5.5 FAQ (Perguntas Frequentes)

- **RF-17** [OBRIGATÓRIO]: Seção de FAQ com componente acordeão (expand/collapse)
- **RF-18** [OBRIGATÓRIO]: Perguntas cobrindo: prazos do INPI, custos, validade de 10 anos, riscos de não registrar, diferença entre razão social e marca
- **RF-19** [OBRIGATÓRIO]: Schema FAQPage para rich snippets no Google

### 5.6 Contato & Consulta Grátis

- **RF-20** [OBRIGATÓRIO]: Formulário de contato com campos: Nome, E-mail, Telefone, Nome da Marca, Mensagem
- **RF-21** [OBRIGATÓRIO]: Dados de contato visíveis (telefone, e-mail, redes sociais) **[REQUER DEFINIÇÃO: dados de contato serão enviados pelo cliente]**
- **RF-22** [OBRIGATÓRIO]: Mapa ou endereço (se aplicável) **[REQUER DEFINIÇÃO: localização física não informada]**

### 5.7 Componentes Globais

- **RF-23** [OBRIGATÓRIO]: Header/Navbar com logo, menu de navegação e CTA de WhatsApp
- **RF-24** [OBRIGATÓRIO]: Footer com links institucionais, dados de contato, redes sociais e links legais
- **RF-25** [OBRIGATÓRIO]: Botão flutuante de WhatsApp fixo em todas as páginas
- **RF-26** [OBRIGATÓRIO]: Política de Privacidade (LGPD) — página dedicada
- **RF-27** [OBRIGATÓRIO]: Termos de Uso — página dedicada com caráter consultivo da pesquisa INPI
- **RF-28** [DESEJÁVEL]: Banner/aviso de cookies (LGPD compliance)

---

## 6. Requisitos Não Funcionais

- **RNF-01** Performance: LCP < 2.5s, FID < 100ms, CLS < 0.1 (Core Web Vitals)
- **RNF-02** Responsividade: Design mobile-first, compatível com smartphones, tablets e desktops
- **RNF-03** SEO: Meta tags, Open Graph, Schema.org (Organization, LocalBusiness, FAQPage, Article), sitemap.xml, robots.txt
- **RNF-04** Acessibilidade: Contraste WCAG AA, semântica HTML5, atributos alt em imagens, navegação por teclado
- **RNF-05** Segurança: HTTPS obrigatório, proteção contra spam no formulário (honeypot ou captcha simples)
- **RNF-06** Compatibilidade: Chrome, Firefox, Safari, Edge (últimas 2 versões)
- **RNF-07** Hospedagem: Compatível com Hostinger ou Vercel com SSL ativo

---

## 7. Fluxos Principais (Happy Path)

**Fluxo 1: Consulta de Viabilidade de Marca**
1. Visitante acessa a Home
2. Visualiza o Hero e identifica a proposta de valor
3. Digita o nome da marca no campo de consulta rápida
4. Clica em "Verificar Disponibilidade" (ou similar)
5. Formulário envia os dados para WhatsApp ou e-mail do Pablo
6. Pablo recebe o lead e retorna com a análise

**Fluxo 2: Contato via WhatsApp**
1. Visitante navega pelo site em qualquer página
2. Clica no botão flutuante de WhatsApp
3. É redirecionado para o WhatsApp com mensagem pré-preenchida
4. Inicia conversa direta com a equipe

**Fluxo 3: Leitura de Conteúdo Educativo**
1. Visitante chega via Google em um artigo do blog
2. Lê o conteúdo sobre registro de marca
3. Visualiza CTA dentro do artigo para consulta gratuita
4. Clica e preenche o formulário de viabilidade

---

## 8. Fluxos Alternativos e Exceções

| Situação | Comportamento esperado |
|----------|------------------------|
| Formulário enviado sem preencher campos obrigatórios | Exibir validação inline com mensagem específica por campo |
| Visitante em dispositivo sem WhatsApp desktop | Abrir WhatsApp Web ou app mobile conforme dispositivo |
| Página de artigo não encontrada (404) | Redirecionar para listagem do blog com mensagem amigável |
| JavaScript desabilitado | Conteúdo principal acessível via HTML semântico; formulário funcional sem JS |

---

## 9. Regras de Negócio

- **RN-01**: O formulário de viabilidade deve enviar o nome da marca informada junto com os dados de contato do lead
- **RN-02**: O botão de WhatsApp deve abrir com mensagem pré-formatada: "Olá! Gostaria de verificar a disponibilidade da minha marca no INPI."
- **RN-03**: Todo conteúdo do blog deve conter CTA para conversão (consulta ou WhatsApp)
- **RN-04**: Textos jurídicos devem ser acessíveis (linguagem simples), conforme diferencial da empresa
- **RN-05**: O site não realiza consulta real ao INPI — trata-se de um formulário de captação de lead para atendimento humano

---

## 10. Integrações e Dependências

| Sistema | Tipo de integração | Dados trocados |
|---------|--------------------|----------------|
| WhatsApp Business | Link direto (wa.me) | Mensagem pré-formatada com dados do visitante |
| Google Analytics / Tag Manager | Script JS | Eventos de conversão, pageviews |
| Google Search Console | Meta tag de verificação | Indexação e performance de busca |
| Instagram | Link externo | Redirecionamento para perfil @registrodireto |
| Formulário de contato | Envio por e-mail (ou integração futura) | Nome, e-mail, telefone, marca, mensagem |

---

## 11. Critérios de Aceite

- [ ] Hero Section exibe headline de impacto, subheadline e CTA funcional para WhatsApp
- [ ] Formulário de viabilidade de marca captura e envia dados corretamente
- [ ] Botão flutuante de WhatsApp funciona em todas as páginas (mobile e desktop)
- [ ] FAQ com acordeão funcional e Schema FAQPage implementado
- [ ] Site 100% responsivo em mobile, tablet e desktop
- [ ] Core Web Vitals dentro dos limites (LCP < 2.5s, CLS < 0.1)
- [ ] Todas as meta tags de SEO presentes (title, description, OG, Schema.org)
- [ ] Política de Privacidade e Termos de Uso acessíveis
- [ ] Blog com estrutura de listagem e página individual de artigo
- [ ] Paleta de cores conforme briefing (Azul Marinho da Marca #283963, Verde #59A451 / #418439, Cinza #F3F4F6)

---

## 12. Fora de Escopo

- Consulta automatizada real ao banco de dados do INPI
- Sistema de login / área do cliente
- E-commerce / pagamento online
- Aplicativo mobile nativo
- CRM integrado (pode ser adicionado em fase futura)
- Tradução para outros idiomas

---

## 13. Dúvidas e Pontos em Aberto

| # | Dúvida | Para quem | Status |
|---|--------|-----------|--------|
| 1 | Número de WhatsApp Business para o botão flutuante e formulários | Pablo Henrique | ⏳ Em aberto |
| 2 | E-mail de contato oficial para exibir no site e receber formulários | Pablo Henrique | ⏳ Em aberto |
| 3 | Logo em alta resolução (SVG/PNG) e materiais visuais existentes | Pablo Henrique | ⏳ Em aberto |
| 4 | Domínio registrodireto.com.br já foi registrado? | Pablo Henrique | ⏳ Em aberto |
| 5 | Existem depoimentos de clientes reais para a seção de prova social? | Pablo Henrique | ⏳ Em aberto |
| 6 | Métricas reais para a seção de credibilidade (quantas marcas registradas, anos de atuação)? | Pablo Henrique | ⏳ Em aberto |
| 7 | Possui endereço físico para exibir no site e no Schema LocalBusiness? | Pablo Henrique | ⏳ Em aberto |
| 8 | O Instagram @registrodireto é o perfil oficial confirmado? | Pablo Henrique | ⏳ Em aberto |

---

## 14. Sugestões de Melhoria (Visão de Produto)

- **SM-01**: Implementar chat com IA para tirar dúvidas 24/7 sobre registro de marca (Fase 8 do orquestrador)
- **SM-02**: Criar calculadora de investimento em registro de marca (simulador de custos INPI)
- **SM-03**: Adicionar timeline visual do processo de registro (fluxo de etapas com status)
- **SM-04**: Integrar com Google Business Profile para SEO Local
- **SM-05**: Adicionar seção de "Casos de Sucesso" com marcas registradas (com autorização dos clientes)
- **SM-06**: Implementar pop-up de saída (exit intent) com oferta de consulta gratuita
- **SM-07**: Criar seção comparativa "Com Registro vs. Sem Registro" para educação do visitante

---

## 15. Histórico de Versões

| Versão | Data | Alteração |
|--------|------|-----------|
| 1.0 | 30/11/2026 | Criação inicial a partir do briefing do cliente |

---

## Identidade Visual Definida (Estilo Vanguard)

| Elemento | Valor |
|----------|-------|
| Cor Primária (Background) | Azul Marinho da Marca `#283963` |
| Cor de Destaque (CTAs) | Verde `#418439` (texto e botões) + `#59A451` (grafismos) |
| Cor de Fundo Claro | Cinza Claro `#F3F4F6` |
| Cor de Texto Claro | Branco `#FFFFFF` |
| Estilo Geral | Corporativo, Tecnológico, Moderno, Escuro |
| Tipografia | A definir pelo Web Designer (sans-serif moderna) |
| Tom de Voz | Autoritário mas acessível, profissional, seguro, direto |

---

## Palavras-Chave SEO Alvo

| Keyword | Prioridade |
|---------|-----------|
| Empresa de registro de marcas | Alta |
| Como registrar uma marca no INPI | Alta |
| Pesquisa de viabilidade de marca gratuita | Alta |
| Registro de marca para pequenas empresas | Média |
| Registro Direto proteção de marcas | Alta (branded) |
| Quanto custa registrar uma marca | Alta |

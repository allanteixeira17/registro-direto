# Auditoria SEO e GEO — Registro Direto

**Data:** 30/11/2026  
**Arquivos:** `index.html`, `blog.html`, três artigos, `privacidade.html`, `termos.html`, `robots.txt`, `sitemap.xml`, `styles.css` e `script.js`  
**Escopo:** revisão estática dos arquivos locais. O domínio e a hospedagem ainda não foram confirmados; não foi feita medição de Core Web Vitals em produção.

## Pontuação

| Área | Nota | Observação |
|---|---:|---|
| SEO técnico | 6,5/10 | Canonicals, sitemap e robots apontam para `registrodireto.com.br`, ainda não confirmado. HTTPS, redirecionamentos e rastreabilidade não podem ser verificados localmente. |
| SEO on-page | 8,5/10 | Páginas têm títulos, descrições, H1 único, conteúdo original e links internos. Página de listagem do blog tem menos conteúdo editorial que os artigos. |
| Dados estruturados | 8,5/10 | Organization, FAQPage e Article estão presentes. LocalBusiness depende de endereço confirmado; Blog poderia receber schema de coleção. |
| Performance | 6,5/10 | JS vanilla pequeno e adiado, CSS sem dependências. Faltam medições reais, compressão do servidor e imagens fotográficas otimizadas; a fonte vem do Google Fonts. |
| Mobile e acessibilidade | 8,5/10 | Layout responsivo, navegação por teclado, labels e reduced motion. Ainda é necessário conferir contraste e fluxo visual em dispositivos reais. |
| Social / Open Graph | 8,5/10 | Tags Open Graph e Twitter Card e imagem SVG 1200×630 presentes. URL de imagem/canônica depende da confirmação do domínio. |
| GEO | 8,0/10 | FAQ, listas e explicações diretas ajudam a extração. Artigos citam fontes oficiais do INPI; autor e canais institucionais ainda carecem de confirmação completa. |
| **Total** | **55/70 — 78,6%** | **Bom, com ajustes externos e dados do cliente pendentes.** |

## Problemas e ações

### Alta prioridade

1. **Confirmar o domínio antes de publicar.** Os canonicals, Open Graph, sitemap e robots usam `https://registrodireto.com.br/`, que aparece como pendência na spec. Atualizar tudo para o domínio definitivo e configurar redirecionamento para uma única versão HTTPS.
2. **Ativar os canais de conversão.** O número de WhatsApp Business e o e-mail oficial não foram fornecidos. Os formulários validam dados, mas não enviam nem armazenam leads enquanto não houver número ou serviço de formulário configurado. Não publicar alegando que há envio ativo.
3. **Revisar política de privacidade e termos.** Os arquivos são modelos informativos e dizem isso; confirmar controlador, canal de privacidade, fornecedores, retenção e fluxo real de atendimento antes de publicar.
4. **Medir Core Web Vitals depois da hospedagem.** Não é possível afirmar LCP, INP ou CLS dentro dos limites apenas pela leitura do código. Medir em dispositivos móveis e ajustar conforme os dados de campo/laboratório.

### Média prioridade

5. Adicionar a meta de verificação do Google Search Console quando o token for fornecido e enviar o sitemap no Search Console.
6. Integrar Google Analytics ou Tag Manager somente após receber os identificadores e definir consentimento e eventos.
7. Substituir o espaço reservado do retrato e as miniaturas CSS por imagens aprovadas, otimizadas em WebP/AVIF, com dimensões e texto alternativo quando forem conteúdo editorial.
8. Criar dados LocalBusiness apenas se houver endereço físico público confirmado.

## Pontos positivos

- Páginas separadas para Home, listagem, artigos, privacidade e termos.
- Títulos e descrições únicos; H1 único em cada página e conteúdo útil nos artigos.
- Schema JSON-LD Organization, FAQPage e Article.
- Links internos descritivos, sitemap e robots.
- FAQ responde às dúvidas listadas na especificação sem inventar valores, prazos ou métricas de negócio.
- Conteúdo educativo liga para fontes oficiais do INPI e deixa explícito que o site não realiza consulta automatizada.

## Implementação realizada (Fase 11)

- Incluídos Open Graph e Twitter Cards nas páginas, com imagem social local em `assets/registro-direto-social.svg`.
- Ajustados títulos de política e termos para ficarem mais descritivos.
- Incluídos links para fontes oficiais do INPI nos artigos sobre pedido e custos.
- Corrigido o fallback de CTA nos artigos enquanto o número oficial não está definido.
- Incluídas sitemap, robots, canonicals e schemas presentes no escopo local.

## Referências primárias consultadas

- [Perguntas frequentes sobre marcas — INPI](https://www.gov.br/inpi/pt-br/acesso-a-informacao/perguntas-frequentes/marcas)
- [Manual de Marcas — como formular e acompanhar pedido](https://manualdemarcas.inpi.gov.br/projects/manual/wiki/03_Como_formular_pedido_de_registro_ou_peticao_de_marca)
- [Lei nº 9.279/1996 — MDIC](https://www.gov.br/mdic/pt-br/acesso-a-informacao/institucional/atos-normativos/leis/lei-no-9-279-de-14-de-maio-de-1996)

# Diagnóstico e otimização de performance mobile

**Escopo analisado:** HTML, `styles.css` e `script.js` do site estático. Não houve medição em navegador, Lighthouse ou ambiente de produção; as observações abaixo são inferências da estrutura local, não valores reais de Core Web Vitals.

## Diagnóstico

- **LCP:** o hero não baixa uma fotografia; o maior conteúdo inicial é o título em texto e uma ilustração CSS, o que evita esperar por um arquivo fotográfico. A fonte DM Serif Display/Sora vem do Google Fonts e pode atrasar a aparência final em redes lentas.
- **INP:** JavaScript vanilla adiado, sem bibliotecas pesadas ou listeners contínuos de scroll. Interações usam IntersectionObserver e eventos pontuais; o processamento esperado é leve.
- **CLS:** não há imagens editoriais carregadas no corpo nem embeds que mudem de tamanho. A ilustração CSS tem dimensões estáveis. A troca de fonte pode causar pequenas diferenças de composição.
- **Peso:** CSS e JS locais, sem framework; fontes externas são o principal recurso de terceiros. O tamanho efetivo e o comportamento de cache precisam ser medidos após publicação.
- **Prioridades:** verificar tempo das fontes em rede móvel; comprimir CSS/JS para publicação; medir LCP/INP/CLS em aparelho real e em ferramenta de laboratório.

## Otimizações aplicadas

- JavaScript separado com `defer`; sem bloqueio de renderização por scripts de terceiros.
- Scroll reveal e navegação ativa usam `IntersectionObserver`, não processamento em cada evento de scroll.
- Menos animação com `prefers-reduced-motion`; efeitos de hover são reduzidos em telas touch.
- Nenhuma fotografia de grande porte é carregada acima da dobra; ilustração do hero usa CSS.
- Fonte Google Fonts solicita apenas os pesos usados e inclui `display=swap`; conexões críticas usam preconnect.
- Imagem social em SVG vetorial leve; imagens futuras devem receber dimensões, `alt`, `loading="lazy"` e conversão WebP/AVIF quando forem adicionadas ao conteúdo.
- Formulários validam no cliente e deixam claro que ainda não transmitem leads sem configuração de canal.

## Ações externas antes de afirmar conformidade

- Ativar HTTPS e compressão Brotli/Gzip no host.
- Confirmar domínio e medir Core Web Vitals após publicar.
- Revisar o waterfall das fontes no celular e considerar hospedagem própria se os dados justificarem.
- Minificar os arquivos na etapa de publicação e configurar cache/CDN conforme a hospedagem.

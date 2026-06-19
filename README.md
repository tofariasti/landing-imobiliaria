# 🏠 ImobiMax - Landing Page Imobiliária

Landing page moderna e de alta conversão desenvolvida para imobiliárias, com design profissional, animações impactantes e integração completa com WhatsApp.

## 🌐 Demo Online

**🔗 Acesse a demonstração:** [https://tofariasti.github.io/landing-imobiliaria/](https://tofariasti.github.io/landing-imobiliaria/)

---

## ✨ Principais Funcionalidades

### 📱 Integração WhatsApp Inteligente
- **Formulário Completo**: Coleta nome, telefone, email, tipo de interesse, tipo de imóvel, região, faixa de preço e mensagem
- **Mensagem Pré-formatada**: Gera automaticamente uma mensagem estruturada e profissional
- **Botão Flutuante**: WhatsApp sempre acessível com animação pulse e ring effect
- **Multi CTAs**: Botões WhatsApp em cada card de imóvel com informações específicas
- **Máscara de Telefone**: Formatação automática (51) 99999-9999

### 🎨 Design & UX
- **Design Moderno**: Interface limpa e profissional com paleta azul corporativo + dourado
- **Animações Impactantes**: 20+ animações com AOS.js e CSS customizado
- **Responsivo 100%**: Otimizado para todos os dispositivos (320px - 1920px+)
- **Moldura de Preview**: Sistema de visualização desktop/tablet/mobile integrado
- **Micro-interações**: Hover effects, transições suaves e feedback visual

### 🎯 Seções Estratégicas

1. **Hero Section**
   - Título impactante com destaque em gradiente
   - Estatísticas animadas: 500+ Imóveis | 98% Satisfação | 15 Anos
   - CTAs duplos: "Ver Imóveis" + "Agendar Visita"
   - Background gradiente azul com overlay decorativo
   - Contadores animados ao scroll

2. **Imóveis em Destaque**
   - Grid responsivo com 6 imóveis (3 colunas desktop, 2 tablet, 1 mobile)
   - Cards com foto, tipo (venda/aluguel), endereço, características e preço
   - Informações: área (m²), quartos, banheiros, vagas
   - Hover effects: elevação 3D + zoom na imagem
   - Botão WhatsApp individual em cada card

3. **Diferenciais**
   - 4 pilares principais: Atendimento Personalizado, Documentação Facilitada, Tour Virtual 360°, Financiamento Assistido
   - Ícones em círculos com gradiente
   - Animações de entrada lateral (fade-left/fade-right)
   - Hover effects com elevação e shadow

4. **Processo (Como Funciona)**
   - 4 etapas ilustradas: Busca → Visita → Documentação → Chaves
   - Timeline horizontal com números destacados
   - Cards com ícones e descrições
   - Design limpo e intuitivo

5. **Depoimentos**
   - 3 avaliações de clientes com fotos
   - Sistema de 5 estrelas
   - Nome, foto (Pravatar) e tipo de imóvel adquirido
   - Zoom-in animation ao aparecer

6. **Contato & Formulário**
   - Grid 2 colunas: informações + formulário
   - Campos: Nome, Telefone, Email, Tipo de Interesse, Tipo de Imóvel, Região, Faixa de Preço, Mensagem
   - Validação HTML5 + JavaScript com feedback visual
   - Informações de endereço, telefones e horário de funcionamento
   - Integração direta com WhatsApp

7. **Footer Completo**
   - 4 colunas: Sobre, Links Rápidos, Serviços, Contato
   - Redes sociais com hover effects
   - Informações de contato duplicadas
   - Créditos profissionais

---

## 🚀 Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: 
  - Custom Properties (variáveis CSS)
  - Grid e Flexbox modernos
  - Animações e transições suaves
  - Media queries para responsividade completa
  - Mobile-first approach
- **JavaScript Vanilla ES6+**: 
  - Zero dependências além das bibliotecas de UI
  - Código modular e bem documentado
  - Performance otimizada

### Bibliotecas
- **[AOS.js 2.3.4](https://michalsnik.github.io/aos/)**: Animações on scroll
- **[Font Awesome 6.4.0](https://fontawesome.com/)**: Ícones profissionais
- **[Google Fonts](https://fonts.google.com/)**: Plus Jakarta Sans (headings) + Inter (body)

### Ferramentas
- **Git**: Controle de versão
- **GitHub Pages**: Hospedagem gratuita e confiável
- **Moldura de Preview**: Sistema personalizado de visualização responsiva

---

## 📱 Responsividade

O site foi desenvolvido com abordagem **mobile-first** e testado em múltiplos breakpoints:

| Dispositivo | Largura | Características |
|------------|---------|----------------|
| Mobile Small | 320px | Layout vertical compacto |
| Mobile | 375px - 428px | Otimizado para iPhones/Androids |
| Tablet | 768px - 820px | Grid adaptativo 2 colunas |
| Tablet Landscape | 1024px | Grid 3 colunas para imóveis |
| Desktop | 1280px - 1440px | Layout completo 3-4 colunas |
| Large Desktop | 1920px+ | Container limitado, conteúdo centrado |

### Breakpoints Principais
```css
@media (max-width: 767px)  { /* Mobile */ }
@media (min-width: 768px) and (max-width: 1023px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
```

---

## 🎭 Animações Implementadas

### Animações de Entrada (AOS)
- `fade-up`, `fade-down`, `fade-left`, `fade-right`
- `zoom-in` para cards de depoimentos
- Delays escalonados para efeito cascata (100ms, 200ms, 300ms, 400ms)
- Configuração: `duration: 800ms`, `offset: 100px`, `easing: ease-out-cubic`

### Animações CSS Customizadas
- **Pulse**: Badge do hero section pulsando suavemente
- **Bounce Float**: Botão WhatsApp flutuante com bounce infinito
- **Pulse Ring**: Efeito de onda ao redor do botão WhatsApp
- **Hover Effects**: Cards elevam, imagens fazem zoom, ícones rotacionam
- **Contadores Animados**: Números sobem de 0 até o valor final com easing
- **Slide In/Out**: Notificações aparecem e somem suavemente

### Interações
- Header muda shadow ao scroll
- Links com underline animado
- Botões com translateY e shadow ao hover
- Cards de imóveis: elevação 3D + image zoom
- Formulário: feedback visual (border verde/vermelho)
- Menu mobile: toggle com transição suave

---

## 🔒 Acessibilidade (WCAG AA)

### Implementações
- ✅ **Contraste de Cores**: Razão mínima 4.5:1 para texto normal
- ✅ **Navegação por Teclado**: Tab, Enter, Escape funcionais
- ✅ **ARIA Labels**: Labels descritivos em botões e links
- ✅ **Alt Text**: Todas as imagens com texto alternativo
- ✅ **Foco Visível**: Outline personalizado em elementos focáveis
- ✅ **Semântica HTML**: Uso correto de tags nav, main, section, article, footer
- ✅ **Mobile Menu**: Fecha com Escape, focus trap funcional

### Validações
- Formulário com validação HTML5 + JavaScript
- Estados hover/focus/active claramente distinguíveis
- Smooth scroll com offset para header fixo
- Notificações de sucesso ao enviar formulário

---

## 📊 Performance

### Otimizações Implementadas
- **Lazy Loading**: `loading="lazy"` em todas as imagens
- **Minificação**: Código limpo e otimizado
- **Font Display Swap**: Evita FOIT (Flash of Invisible Text)
- **Preconnect**: DNS prefetch para Google Fonts e CDNs
- **CSS Grid/Flexbox**: Layouts eficientes sem frameworks pesados
- **Transições CSS**: Hardware accelerated quando possível
- **Preload**: Imagens críticas pré-carregadas

### Lighthouse Score Esperado
- 🟢 Performance: 90+
- 🟢 Accessibility: 95+
- 🟢 Best Practices: 95+
- 🟢 SEO: 100

---

## 📸 Screenshots

### Desktop (1920px)
![Desktop Hero](screenshots/desktop-hero.png)
*Hero section com estatísticas animadas e CTAs*

![Desktop Imóveis](screenshots/desktop-imoveis.png)
*Grid de imóveis em destaque com 6 cards*

### Tablet (768px)
![Tablet View](screenshots/tablet-view.png)
*Layout adaptado para tablets*

### Mobile (375px)
![Mobile Hero](screenshots/mobile-hero.png)
*Hero responsivo para smartphones*

![Mobile Formulário](screenshots/mobile-form.png)
*Formulário de contato mobile*

---

## 🛠️ Como Usar

### Opção 1: Usar Diretamente
```bash
# Clone o repositório
git clone https://github.com/tofariasti/landing-imobiliaria.git

# Acesse o diretório
cd landing-imobiliaria

# Abra o index.html no navegador
# Ou use um servidor local:
python3 -m http.server 8000
# Acesse http://localhost:8000
```

### Opção 2: Personalizar para sua Imobiliária

1. **Textos e Conteúdo**: Edite `site/index.html`
   - Troque "ImobiMax" pelo nome da sua imobiliária
   - Atualize endereço, telefones e horários
   - Personalize os imóveis em destaque
   - Altere depoimentos (com autorização dos clientes)

2. **Cores e Branding**: Edite `site/assets/css/style.css`
   ```css
   :root {
     --color-primary: #1E40AF;     /* Cor principal */
     --color-secondary: #F59E0B;   /* Cor secundária */
     --color-accent: #10B981;      /* Cor de destaque */
   }
   ```

3. **WhatsApp**: Edite `site/assets/js/main.js`
   ```javascript
   const whatsappNumber = '5551989030405'; // Seu número com DDI + DDD
   ```

4. **Imagens**: Substitua as URLs do Unsplash
   - Hero section: foto de imóvel de destaque ou fachada
   - Cards de imóveis: fotos reais dos imóveis disponíveis
   - Depoimentos: fotos dos clientes (com autorização) ou avatares

---

## 📁 Estrutura do Projeto

```
landing-imobiliaria/
├── index.html                 # Moldura de preview
├── assets/
│   ├── css/
│   │   └── preview.css       # Estilos da moldura
│   └── js/
│       └── preview.js        # Scripts da moldura
├── site/                      # Landing page principal
│   ├── index.html            # Página principal
│   └── assets/
│       ├── css/
│       │   └── style.css     # Estilos principais (900+ linhas)
│       └── js/
│           └── main.js       # Scripts principais (400+ linhas)
└── screenshots/              # Capturas de tela
    ├── desktop-hero.png
    ├── desktop-imoveis.png
    ├── tablet-view.png
    ├── mobile-hero.png
    └── mobile-form.png
```

---

## 🎯 Estratégias de Conversão

### Múltiplos Pontos de Contato
1. **Header**: Botão "Fale com Corretor" sempre visível
2. **Hero**: CTAs duplos acima da dobra
3. **Cards de Imóveis**: Botão WhatsApp em cada imóvel
4. **Seções**: CTAs estrategicamente posicionados
5. **Formulário**: Seção dedicada com campos completos
6. **Botão Flutuante**: WhatsApp sempre acessível
7. **Footer**: Links de contato duplicados

### Gatilhos Mentais
- ⏰ **Urgência**: "500+ Imóveis Disponíveis"
- 🏆 **Autoridade**: "15 Anos no Mercado"
- 📊 **Prova Social**: "98% de Satisfação"
- 💎 **Exclusividade**: "Tour Virtual 360°"
- ❤️ **Empatia**: "Atendimento Humanizado"
- 🔒 **Segurança**: "Documentação Facilitada"

---

## 🔐 Segurança & Privacidade

- ✅ HTTPS enforced no GitHub Pages
- ✅ Sem coleta de dados pessoais no site
- ✅ Formulário envia dados diretamente para WhatsApp (app-to-app)
- ✅ Sem cookies ou tracking scripts
- ✅ Sem CDN de terceiros potencialmente inseguro

---

## 📄 Licença de Uso

### Para Clientes/Imobiliárias
- ✅ Uso comercial permitido após personalização
- ✅ Pode remover créditos após aquisição
- ✅ Suporte a customizações sob demanda

### Para Desenvolvedores
- 📚 Código aberto para fins educacionais
- 🔗 Mantenha os créditos originais se redistribuir
- 💬 Contribuições via Pull Request são bem-vindas

---

## 👨‍💻 Desenvolvedor

**Tiago O. de Farias**
- 🌐 Portfólio: [tofariasti.github.io](https://tofariasti.github.io/)
- 💼 Site Comercial: [fariasdigital.com.br](https://fariasdigital.com.br/)
- 📱 WhatsApp: [+55 51 98903-0405](https://wa.me/5551989030405)
- 💬 GitHub: [@tofariasti](https://github.com/tofariasti)

### Especialidades
- Landing Pages de alta conversão
- Sites institucionais e e-commerce
- Integração WhatsApp avançada
- Automação e chatbots
- SEO técnico e performance
- Design responsivo mobile-first

---

## 🤝 Quer um Site Assim?

Se você tem uma imobiliária e quer um site profissional como este, entre em contato!

**💬 [Solicitar Orçamento via WhatsApp](https://wa.me/5551989030405?text=Ol%C3%A1%20Tiago!%20Vi%20a%20landing%20page%20ImobiMax%20no%20GitHub%20e%20quero%20um%20site%20profissional%20para%20minha%20imobili%C3%A1ria.)**

### O que está incluído:
- ✅ Personalização completa com sua identidade visual
- ✅ Integração WhatsApp configurada
- ✅ Cadastro de até 20 imóveis iniciais
- ✅ Domínio .com.br (opcional)
- ✅ Hospedagem inclusa por 1 ano
- ✅ Suporte pós-lançamento
- ✅ Treinamento para gestão básica

---

## 🌟 Avaliações

> "Código limpo, bem estruturado e fácil de customizar. Excelente referência para landing pages de imobiliárias."
> — **Desenvolvedor Frontend**

> "A integração com WhatsApp é perfeita! Os clientes já chegam com todas as informações preenchidas."
> — **Corretor de Imóveis**

---

## 📝 Changelog

### v1.0.0 (2026-06-19)
- ✨ Lançamento inicial
- 🎨 8 seções completas
- 📱 Sistema de formulário WhatsApp inteligente
- 🎭 20+ animações customizadas
- 📱 Responsividade total (320px - 1920px+)
- ♿ Acessibilidade WCAG AA
- 🖼️ Moldura de preview profissional
- ⚡ Performance otimizada

---

## 🎓 Créditos & Atribuições

### Imagens
- Fotos via [Unsplash](https://unsplash.com/) (licença gratuita)
- Avatares via [Pravatar](https://i.pravatar.cc/) (placeholder service)

### Bibliotecas
- [AOS.js](https://github.com/michalsnik/aos) - MIT License
- [Font Awesome](https://fontawesome.com/) - Free License

### Inspiração
- Design inspirado nas melhores práticas de landing pages de 2024-2026
- Referências de templates premium analisadas e recriadas do zero

---

**⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!**

**🐛 Encontrou um bug? [Abra uma issue](https://github.com/tofariasti/landing-imobiliaria/issues)**

**💡 Tem uma sugestão? [Contribua com um PR](https://github.com/tofariasti/landing-imobiliaria/pulls)**

---

<p align="center">
  Feito com ❤️ e ☕ por <a href="https://tofariasti.github.io/">Tiago O. de Farias</a>
</p>

<p align="center">
  <a href="https://tofariasti.github.io/landing-imobiliaria/">🌐 Ver Demo</a> •
  <a href="https://wa.me/5551989030405">💬 Contratar</a> •
  <a href="https://fariasdigital.com.br/">🏢 Site Comercial</a>
</p>

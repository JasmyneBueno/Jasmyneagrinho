// Controle de Estado da Aplicação
const AppState = {
    currentFontSize: 16,
    minFontSize: 12,
    maxFontSize: 24,
    currentSlide: 0,
    testimonials: [
        {
            quote: "A transição para o confinamento estruturado mudou nosso patamar. Saímos de 18 litros/vaca/dia para 31 litros, reduzindo a área de pastagem e gerando nossa própria energia com os dejetos.",
            author: "Ricardo Werneck",
            meta: "Proprietário da Fazenda Santa Maria (Castro/PR)"
        },
        {
            quote: "O controle térmico e o foco no bem-estar animal reduziram drasticamente os casos de mastite na propriedade. Produtividade constante o ano inteiro, sem sofrer com as secas.",
            author: "Dra. Mariana Costa",
            meta: "Consultora Técnica e Veterinária"
        }
    ],
    faqItems: [
        {
            question: "O confinamento intensivo realmente pode ser considerado sustentável?",
            answer: "Sim. Ao concentrar os animais de forma planejada, reduz-se a pressão por desmatamento de novas pastagens. Além disso, o sistema permite a coleta centralizada de 100% dos dejetos, viabilizando a produção de biogás e biofertilizantes, mitigando o impacto ambiental."
        },
        {
            question: "Qual o investimento inicial médio para a transição?",
            answer: "O investimento varia de acordo com a escala do rebanho e o nível de automação escolhido (Compost Barn ou Free Stall). Contudo, o retorno sobre o investimento (ROI) costuma ocorrer entre 24 e 36 meses devido ao aumento expressivo da produtividade por hectare."
        },
        {
            question: "Como funciona a gestão do estresse térmico no sistema?",
            answer: "As instalações utilizam sensores automatizados que ativam linhas de aspersão e ventiladores de alto fluxo sempre que a temperatura e a umidade atingem limites críticos, mantendo as vacas na zona de conforto térmico."
        }
    ]
};

// Inicialização dos Componentes Dinâmicos
document.addEventListener("DOMContentLoaded", () => {
    initAccessibility();
    initCarousel();
    initAccordion();
    initFormHandler();
});

// Acessibilidade: Tamanho de Fonte e Contraste
function initAccessibility() {
    const rootHtml = document.documentElement;
    const body = document.body;

    document.getElementById("btn-increase").addEventListener("click", () => {
        if (AppState.currentFontSize < AppState.maxFontSize) {
            AppState.currentFontSize += 2;
            rootHtml.style.fontSize = `${AppState.currentFontSize}px`;
        }
    });

    document.getElementById("btn-decrease").addEventListener("click", () => {
        if (AppState.currentFontSize > AppState.minFontSize) {
            AppState.currentFontSize -= 2;
            rootHtml.style.fontSize = `${AppState.currentFontSize}px`;
        }
    });

    document.getElementById("btn-contrast").addEventListener("click", () => {
        body.classList.toggle("high-contrast");
    });
}

// Carrossel Baseado em Array de Objetos
function initCarousel() {
    const container = document.getElementById("carousel-container");
    if (!container) return;

    // Renderização dos Slides
    container.innerHTML = AppState.testimonials.map(item => `
        <div class="testimonial-card">
            <p class="testimonial-quote">"${item.quote}"</p>
            <div class="testimonial-author">${item.author}</div>
            <div class="testimonial-meta">${item.meta}</div>
        </div>
    `).join('');

    const updateSlide = () => {
        container.style.transform = `translateX(-${AppState.currentSlide * 100}%)`;
    };

    document.getElementById("next-slide").addEventListener("click", () => {
        AppState.currentSlide = (AppState.currentSlide + 1) % AppState.testimonials.length;
        updateSlide();
    });

    document.getElementById("prev-slide").addEventListener("click", () => {
        AppState.currentSlide = (AppState.currentSlide - 1 + AppState.testimonials.length) % AppState.testimonials.length;
        updateSlide();
    });
}

// Acordeão Baseado em Array de Objetos
function initAccordion() {
    const faqContainer = document.getElementById("faq-accordion");
    if (!faqContainer) return;

    // Renderização dos Itens do FAQ
    faqContainer.innerHTML = AppState.faqItems.map((item, index) => `
        <div class="accordion-item" data-index="${index}">
            <button class="accordion-header" aria-expanded="false">
                <span>${item.question}</span>
                <span class="accordion-icon" aria-hidden="true">▼</span>
            </button>
            <div class="accordion-content">
                <p style="padding-top: 12px;">${item.answer}</p>
            </div>
        </div>
    `).join('');

    // Lógica de Interação
    faqContainer.querySelectorAll(".accordion-header").forEach(header => {
        header.addEventListener("click", () => {
            const currentItem = header.parentElement;
            const content = currentItem.querySelector(".accordion-content");
            const isExpanded = currentItem.classList.contains("active");

            // Fecha todos antes de abrir o atual
            faqContainer.querySelectorAll(".accordion-item").forEach(item => {
                item.classList.remove("active");
                item.querySelector(".accordion-content").style.maxHeight = null;
                item.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
            });

            if (!isExpanded) {
                currentItem.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px";
                header.setAttribute("aria-expanded", "true");
            }
        });
    });
}

// Manipulação do Formulário de Leads
function initFormHandler() {
    const form = document.getElementById("lead-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Obrigado pelo contato! Nossa equipe técnica entrará em contato nas próximas 2 horas para agendar o seu diagnóstico.");
        form.reset();
    });
}
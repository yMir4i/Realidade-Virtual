/* =========================================
   CONTEÚDO EDUCATIVO DOS 4 BLOCOS COM NOMES
   ========================================= */
const MODULES = [
  {
    id: 1,
    number: "01",
    name: "O que é Realidade Virtual?",
    slides: [
      {
        title: "Hardware Visual e Sensores",
        body: "O hardware visual proporciona a experiência visual da Realidade Virtual, enquanto os sensores identificam os movimentos e a posição do usuário, permitindo que o ambiente virtual acompanhe suas ações.",
        points: [
          { title: "Óculos de Realidade Virtual (VR):", desc: "permitem visualizar ambientes virtuais em 3D, criando a sensação de estar dentro de outro mundo." },
          { title: "Telas e lentes:", desc: "exibem as imagens próximas aos olhos e ajustam a perspectiva para criar a sensação de profundidade." },
          { title: "Sensor de Movimento:", desc: "identifica movimentos da cabeça e permite olhar para diferentes direções dentro do ambiente virtual." },
          { title: "Sensor de Posição:", desc: "acompanha a localização e o deslocamento do usuário, reproduzindo seus movimentos no espaço virtual." }
        ],
        img: `<img src="hardware.png" alt="Hardware Visual e Sensores">`
      },
      {
        title: "Software",
        body: "É a parte responsável por criar, controlar e executar os ambientes virtuais.",
        points: [
          { title: "Criação de ambientes 3D:", desc: "softwares desenvolvem cenários virtuais, como jogos, salas, cidades e espaços de treinamento." },
          { title: "Processamento de movimentos:", desc: "interpreta as informações recebidas dos sensores e atualiza o ambiente conforme os movimentos do usuário." },
          { title: "Interatividade e simulação:", desc: "permite que o usuário interaja com objetos, realize atividades e simule situações dentro do mundo virtual." }
        ],
        img: `<img src="software.jpg" alt="Software">`
      }
    ]
  },
  {
    id: 2,
    number: "02",
    name: "A Solução",
    slides: [
      {
        title: "Aplicação Prática",
        body: "A Realidade Virtual oferece soluções práticas para diversas áreas, permitindo que nós vivenciemos situações simuladas em ambientes digitais, sem precisar estar fisicamente no local.",
        points: [
          { title: "Qual foi o setor escolhido?", desc: "Medicina, com foco no treinamento de cirurgias e procedimentos médicos." },
          { title: "Por que medicina?", desc: "É uma área em que a precisão e a segurança são fundamentais, e a Realidade Virtual permite preparar profissionais sem colocar pacientes em risco durante o treinamento." },
          { title: "Interação com o ambiente:", desc: "O profissional utiliza óculos VR e controles para visualizar o corpo humano em 3D e praticar procedimentos cirúrgicos em um paciente virtual." }
        ],
        img: `<img src="aplicacao.jpg" alt="Aplicação Prática">`
      },
      {
        title: "Quais são os benefícios?",
        body: "A aplicação da Realidade Virtual na medicina traz melhorias importantes para a formação dos profissionais de saúde, oferecendo uma maneira mais segura, prática e interativa de aprender e aperfeiçoar procedimentos médicos.",
        points: [
          { title: "Redução de riscos:", desc: "permite praticar cirurgias sem colocar pacientes reais em perigo durante o treinamento." },
          { title: "Economia de recursos:", desc: "diminui a necessidade de utilizar materiais médicos e estruturas físicas em algumas etapas da preparação." },
          { title: "Melhor capacitação:", desc: "possibilita repetir procedimentos diversas vezes, ajudando os profissionais a desenvolverem suas habilidades e confiança." }
        ],
        img: `<img src="beneficios.jpg" alt="Quais são os benefíios?">`
      }
    ]
  },
  {
    id: 3,
    number: "03",
    name: "Por que investir em Realidade Virtual?",
    slides: [
      {
        title: "Por que a VR se destaca?",
        body: "Embora a Realidade Aumentada e a Realidade Mista ofereçam possibilidades interessantes, a Realidade Virtual se destaca por proporcionar uma experiência de imersão completa, colocando o usuário diretamente dentro de um ambiente totalmente controlado.",
        points: [
          { title: "Imersão superior", desc: "Enquanto a AR adiciona elementos digitais ao mundo real e a MR mistura elementos virtuais e físicos, a VR transporta o usuário para um ambiente inteiramente virtual, sem depender do espaço físico ao redor." },
          { title: "Foco absoluto:", desc: "Diferente das outras tecnologias, a VR reduz as distrações externas, permitindo concentração total na atividade e no aprendizado." },
          { title: "Simulação sem limites físicos:", desc: "Permite criar cenários complexos, reproduzir situações de risco e realizar treinamentos sem interferências ou limitações do ambiente real." }
        ],
        img: `<img src="destaque.jpg" alt="Por que a VR se destaca?">`
      },
      {
        title: "Por que você deve investir em VR?",
        body: "Investir em Realidade Virtual é apostar em uma tecnologia que transforma a maneira de aprender, treinar e executar atividades. Mesmo exigindo um investimento inicial, seus benefícios podem gerar economia e resultados melhores a longo prazo.",
        points: [
          { title: "Economia a longo prazo:", desc: "reduz gastos com materiais físicos, equipamentos descartáveis e estruturas necessárias para treinamentos presenciais." },
          { title: "Mais eficiência e produtividade:", desc: "permite realizar treinamentos repetidamente, desenvolver habilidades e preparar profissionais em menos tempo." },
          { title: "Retorno sobre o investimento (ROI):", desc: "o custo inicial pode ser compensado pela redução de despesas, diminuição de erros e melhoria dos resultados." }
        ],
        img: `<img src="investir.jpg" alt="Por que você deve investir em VR?">`
      }
    ]
  },
  {
    id: 4,
    number: "04",
    name: "Superando Barreiras",
    slides: [
      {
        title: "Desafios e Superação",
        body: "Apesar de suas vantagens, a Realidade Virtual ainda apresenta desafios, sendo o principal deles o enjoo de movimento (cybersickness). Com os avanços da tecnologia, ela está se tornando cada vez mais confortável e eficiente.",
        points: [
          { title: "Principal fraqueza — Cybersickness:", desc: "pode causar tontura, náuseas, dor de cabeça e desconforto após algum tempo utilizando os óculos VR." },
          { title: "Por que isso acontece?", desc: "Ocorre devido a um conflito sensorial: os olhos enxergam movimentos dentro do ambiente virtual, mas o sistema vestibular, localizado no ouvido interno e responsável pelo equilíbrio, percebe que o corpo está parado." },
          { title: "Soluções tecnológicas:", desc: "utilização de telas com altas taxas de atualização, menor latência e rastreamento mais preciso dos movimentos para reduzir atrasos e enjoo." },
          { title: "Ergonomia e conforto:", desc: "desenvolvimento de óculos mais leves, melhor distribuição de peso e dispositivos sem fios, proporcionando maior liberdade de movimento." }
        ],
        img: `<img src="desafios.png" alt="Desafios e Superação">`
      }
    ]
  }
];

const state = {
  theme: 'dark',
  unlockedUpTo: 1,
  completedBlocks: new Set(),
  activeBlockIndex: 0,
  activeSlideIndex: 0,
  visitedSlidesInCurrentBlock: new Set()
};

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const screens = {
    home: document.getElementById('screen-home'),
    loading: document.getElementById('screen-loading'),
    menu: document.getElementById('screen-menu'),
    slides: document.getElementById('screen-slides'),
    thanks: document.getElementById('screen-thanks')
  };
  const headerStatus = document.getElementById('header-status');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');

  function showScreen(name, statusText) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
    headerStatus.textContent = statusText;
  }

  themeToggleBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', state.theme);
    themeLabel.textContent = state.theme === 'dark' ? 'TEMA CLARO' : 'TEMA ESCURO';
  });

  document.getElementById('btn-start').addEventListener('click', () => {
    showScreen('loading', 'CARREGANDO');
    const percentEl = document.getElementById('loader-percent');
    const fillEl = document.getElementById('loader-bar-fill');
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 6) + 3;
      if (progress >= 100) {
        progress = 100;
        percentEl.textContent = '100%';
        fillEl.style.width = '100%';
        clearInterval(interval);
        setTimeout(() => {
          renderMenu();
          showScreen('menu', 'MÓDULOS');
        }, 260);
      } else {
        percentEl.textContent = `${progress}%`;
        fillEl.style.width = `${progress}%`;
      }
    }, 110); /* carregamento ~2,5s para o óculos VR completar alguns giros de 360° */
  });

  document.getElementById('brand-home').addEventListener('click', () => {
    showScreen('home', 'INÍCIO');
  });

  document.getElementById('btn-back-home').addEventListener('click', () => {
    showScreen('home', 'INÍCIO');
  });

  function renderMenu() {
    const grid = document.getElementById('blocks-grid');
    grid.innerHTML = '';

    MODULES.forEach((mod, index) => {
      const isUnlocked = mod.id <= state.unlockedUpTo;
      const isCompleted = state.completedBlocks.has(mod.id);

      const card = document.createElement('div');
      card.className = `block-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''}`;

      let statusBadge = 'BLOQUEADO';
      let footerHint = '🔒 Bloqueado';

      if (isCompleted) {
        statusBadge = 'CONCLUÍDO';
        footerHint = '✓ Revisar conteúdo';
      } else if (isUnlocked) {
        statusBadge = 'DISPONÍVEL';
        footerHint = '▶ Acessar slides';
      }

      card.innerHTML = `
        <div class="block-top-row">
          <span class="block-num-tag">${mod.number}</span>
          <span class="block-badge">${statusBadge}</span>
        </div>
        <div class="block-title">${mod.name}</div>
        <div class="block-footer-hint">${footerHint}</div>
      `;

      if (isUnlocked) {
        card.addEventListener('click', () => openBlock(index));
      }

      grid.appendChild(card);
    });
  }

  function openBlock(blockIndex, slideIndex = 0) {
    const mod = MODULES[blockIndex];
    state.activeBlockIndex = blockIndex;
    state.activeSlideIndex = slideIndex;
    state.visitedSlidesInCurrentBlock = state.completedBlocks.has(mod.id)
      ? new Set(mod.slides.map((_, i) => i))
      : new Set([slideIndex]);
    renderSlide();
    showScreen('slides', `BLOCO ${MODULES[blockIndex].number}`);
  }

  function renderSlide() {
    const mod = MODULES[state.activeBlockIndex];
    const slide = mod.slides[state.activeSlideIndex];
    const totalSlides = mod.slides.length;

    state.visitedSlidesInCurrentBlock.add(state.activeSlideIndex);

    const isMulti = Array.isArray(slide.parts);
    const tagText = `BLOCO ${mod.number}: ${mod.name} • SLIDE 0${state.activeSlideIndex + 1}`;
    document.getElementById('slide-stage').hidden = isMulti;
    document.getElementById('slide-stage-multi').hidden = !isMulti;
    document.getElementById('slide-counter').textContent = `${state.activeSlideIndex + 1} / ${totalSlides}`;

    const pointsHTML = (points) => points.map(pt => `
        <li>
          <div class="slide-point-content">
            <strong>${pt.title}</strong>
            <span>${pt.desc}</span>
          </div>
        </li>`).join('');

    if (isMulti) {
      // slide com duas partes lado a lado (conteúdo original, sem alterações)
      document.getElementById('slide-tag-multi').textContent = tagText;
      document.getElementById('slide-parts').innerHTML = slide.parts.map(p => `
        <section class="slide-part">
          <div class="slide-visual-box">${p.img}</div>
          <h2 class="slide-heading">${p.title}</h2>
          <p class="slide-body">${p.body}</p>
          <ul class="slide-points">${pointsHTML(p.points)}</ul>
        </section>`).join('');
    } else {
      document.getElementById('slide-tag').textContent = tagText;
      document.getElementById('slide-heading').textContent = slide.title;
      document.getElementById('slide-body').textContent = slide.body;
      document.getElementById('slide-visual').innerHTML = slide.img;
      document.getElementById('slide-points').innerHTML = pointsHTML(slide.points);
    }

    const dotsEl = document.getElementById('slide-dots');
    dotsEl.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = 'slide-dot';
      if (i === state.activeSlideIndex) dot.classList.add('active');
      else if (state.visitedSlidesInCurrentBlock.has(i)) dot.classList.add('visited');
      dotsEl.appendChild(dot);
    }

    const prevBtn = document.getElementById('btn-prev-slide');
    const nextBtn = document.getElementById('btn-next-slide');

    // só fica desativado no primeiro slide do primeiro bloco
    prevBtn.disabled = state.activeBlockIndex === 0 && state.activeSlideIndex === 0;

    const isLastSlide = state.activeSlideIndex === totalSlides - 1;
    if (isLastSlide) {
      nextBtn.textContent = mod.id < MODULES.length
        ? 'CONCLUIR E IR AO PRÓXIMO BLOCO →'
        : 'ENCERRAR ✓';
    } else {
      nextBtn.textContent = 'PRÓXIMO SLIDE →';
    }
  }

  document.getElementById('btn-prev-slide').addEventListener('click', () => {
    if (state.activeSlideIndex > 0) {
      state.activeSlideIndex--;
      renderSlide();
    } else if (state.activeBlockIndex > 0) {
      // volta para o último slide do bloco anterior
      const prevIndex = state.activeBlockIndex - 1;
      openBlock(prevIndex, MODULES[prevIndex].slides.length - 1);
    }
  });

  document.getElementById('btn-next-slide').addEventListener('click', () => {
    const mod = MODULES[state.activeBlockIndex];
    const isLastSlide = state.activeSlideIndex === mod.slides.length - 1;

    if (!isLastSlide) {
      state.activeSlideIndex++;
      renderSlide();
    } else {
      if (state.visitedSlidesInCurrentBlock.size === mod.slides.length) {
        state.completedBlocks.add(mod.id);
        if (mod.id === state.unlockedUpTo && state.unlockedUpTo < MODULES.length) {
          state.unlockedUpTo++;
        }
      }
      if (state.activeBlockIndex < MODULES.length - 1) {
        // passa direto para o próximo bloco
        openBlock(state.activeBlockIndex + 1, 0);
      } else {
        // último bloco: tela de agradecimento
        showScreen('thanks', 'ENCERRADO');
      }
    }
  });

  document.getElementById('btn-thanks-home').addEventListener('click', () => {
    showScreen('home', 'INÍCIO');
  });

  document.getElementById('btn-back-menu').addEventListener('click', () => {
    renderMenu();
    showScreen('menu', 'MÓDULOS');
  });
});
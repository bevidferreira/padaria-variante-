const WHATSAPP_NUMBER = '351912287641';

const DISHES = [
  {
    id: 'tripas-porto',
    name: 'Tripas à Moda do Porto',
    categories: ['pratos-do-dia', 'especialidades'],
    categoryLabel: 'Prato do Dia · Especialidades',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Receita emblemática do Norte, cozinhada lentamente com feijão branco, carnes selecionadas, enchidos tradicionais e cominhos.',
    image: './assets/images/tripas-a-moda-do-porto.jpg',
    motif: 'pot',
  },
  {
    id: 'rojoes-portuguesa',
    name: 'Rojões à Portuguesa',
    categories: ['pratos-do-dia', 'carnes'],
    categoryLabel: 'Prato do Dia · Carnes',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Carne de porco marinada em vinho e alho, dourada no tacho e servida com batata frita, castanhas e pickles.',
    image: './assets/images/rojoes-a-portuguesa.jpg',
    motif: 'pan',
  },
  {
    id: 'papas-sarrabulho',
    name: 'Papas de Sarrabulho',
    categories: ['pratos-do-dia', 'especialidades'],
    categoryLabel: 'Prato do Dia · Especialidades',
    priceLabel: 'Disponibilidade & preço sob consulta',
    description:
      'Especialidade minhota rica e reconfortante, preparada segundo a tradição da região com carnes variadas e especiarias.',
    image: './assets/images/papas-de-sarrabulho.jpg',
    motif: 'bowl',
  },
  {
    id: 'frango-churrasco',
    name: 'Frango de Churrasco',
    categories: ['pratos-do-dia', 'carnes'],
    categoryLabel: 'Prato do Dia · Carnes',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Frango assado na brasa com pele crocante, temperado com limão, alho e ervas aromáticas da cozinha portuguesa.',
    image: './assets/images/frango-de-churrasco.jpg',
    motif: 'grill',
  },
  {
    id: 'bacalhau-liberdade',
    name: 'Postinhas de Bacalhau à Liberdade',
    categories: ['bacalhau', 'peixes'],
    categoryLabel: 'Bacalhau · Peixes',
    priceLabel: 'Disponibilidade & preço sob consulta',
    description:
      'Postas de bacalhau fritas em azeite, cobertas com cebolada dourada e acompanhadas de batata às rodelas e azeitonas.',
    image: './assets/images/bacalhau-liberdade.jpg',
    motif: 'fish',
  },
  {
    id: 'entrecosto-forno',
    name: 'Entrecosto Assado no Forno',
    categories: ['pratos-do-dia', 'carnes'],
    categoryLabel: 'Prato do Dia · Carnes',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Entrecosto tenro assado lentamente no forno com vinho branco, louro e alho até ganhar uma crosta apurada.',
    image: './assets/images/entrecosto-assado-no-forno.jpg',
    motif: 'roast',
  },
  {
    id: 'pernil-forno',
    name: 'Pernil Assado no Forno',
    categories: ['pratos-do-dia', 'carnes'],
    categoryLabel: 'Prato do Dia · Carnes',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Pernil suculento assado no forno em lume brando, servido fatiado com o seu próprio molho aromático e batata assada.',
    image: './assets/images/pernil-assado-no-forno.jpg',
    motif: 'roast',
  },
  {
    id: 'arroz-tentaculos',
    name: 'Arroz de Tentáculos',
    categories: ['peixes', 'especialidades'],
    categoryLabel: 'Peixes · Especialidades',
    priceLabel: 'Disponibilidade & preço sob consulta',
    description:
      'Arroz malandrinho de polvo cozinhado em tacho de barro com tentáculos tenros, azeite virgem e coentros frescos.',
    image: './assets/images/arroz-de-tentaculos.jpg',
    motif: 'pot',
  },
  {
    id: 'combinado-francesinha',
    name: 'Combinado de Frango com Molho de Francesinha',
    categories: ['pratos-do-dia', 'especialidades', 'carnes'],
    categoryLabel: 'Prato do Dia · Especialidades',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Peito de frango grelhado servido com o nosso molho artesanal de francesinha, bem quente e equilibrado.',
    image: './assets/images/combinado-frango-francesinha.jpg',
    motif: 'pan',
  },
  {
    id: 'pataniscas-arroz-feijao',
    name: 'Pataniscas de Bacalhau com Arroz de Feijão',
    categories: ['pratos-do-dia', 'bacalhau'],
    categoryLabel: 'Prato do Dia · Bacalhau',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Pataniscas douradas e leves de bacalhau desfiado com salsa, acompanhadas por arroz malandrinho de feijão encarnado.',
    image: './assets/images/pataniscas-de-bacalhau.jpg',
    motif: 'fish',
  },
  {
    id: 'arroz-miudos-asas',
    name: 'Arroz de Miúdos com Asas de Frango Frito',
    categories: ['pratos-do-dia', 'carnes'],
    categoryLabel: 'Prato do Dia · Carnes',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Arroz solto e apurado no forno com miúdos tradicionais, servido com asas de frango crocantes e bem temperadas.',
    image: './assets/images/arroz-de-miudos.jpg',
    motif: 'pot',
  },
  {
    id: 'bacalhau-com-natas',
    name: 'Bacalhau com Natas',
    categories: ['pratos-do-dia', 'bacalhau'],
    categoryLabel: 'Prato do Dia · Bacalhau',
    priceLabel: '9,00 € (Prato do Dia, quando aplicável)',
    description:
      'Lascas de bacalhau envolvidas em creme suave de natas, cebola refogada e batata em cubos, gratinado no forno.',
    image: './assets/images/bacalhau-com-natas.jpg',
    motif: 'bowl',
  },
  {
    id: 'lombo-castanhas',
    name: 'Lombo Assado com Castanhas',
    categories: ['carnes', 'especialidades'],
    categoryLabel: 'Carnes · Especialidades',
    priceLabel: 'Disponibilidade & preço sob consulta',
    description:
      'Lombo de porco assado com castanhas tenras e ervas aromáticas, evocando os melhores sabores da mesa portuguesa.',
    image: './assets/images/lombo-assado-castanhas.jpg',
    motif: 'roast',
  },
  {
    id: 'pescada-broa',
    name: 'Pescada com Broa no Forno',
    categories: ['peixes', 'especialidades'],
    categoryLabel: 'Peixes · Especialidades',
    priceLabel: 'Disponibilidade & preço sob consulta',
    description:
      'Lombos de pescada cozinhados no forno sob camada dourada de broa de milho, alho picado e azeite português.',
    image: './assets/images/pescada-com-broa.jpg',
    motif: 'fish',
  },
];

const MOTIF_ICONS = {
  pot: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 28h36v14a12 12 0 0 1-12 12H26a12 12 0 0 1-12-12V28Z"/><path d="M10 31h4m36 0h4"/><path d="M18 22h28a4 4 0 0 1 4 4v2H14v-2a4 4 0 0 1 4-4Z"/><path d="M26 16c0-2 2-3 2-5m8 5c0-2 2-3 2-5"/></svg>',
  pan: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="28" cy="34" r="16"/><circle cx="28" cy="34" r="11"/><path d="M44 34h12"/><path d="M22 20c0-2 2-3 2-5m8 5c0-2 2-3 2-5"/></svg>',
  bowl: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 28h40c0 12-8.5 21-20 21S12 40 12 28Z"/><path d="M22 49h20"/><path d="M24 20c0-2.5 2-3.5 2-6m8 6c0-2.5 2-3.5 2-6m6 6c0-2.5 2-3.5 2-6"/></svg>',
  grill: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="32" cy="34" rx="20" ry="12"/><path d="M16 34h32M22 26v16M32 22v24M42 26v16"/><path d="M24 16c0-2 2-3 2-5m12 5c0-2 2-3 2-5"/></svg>',
  fish: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M46 32c-6 8-16 11-26 8-5-2-9-5-11-8 2-3 6-6 11-8 10-3 20 0 26 8Z"/><path d="M46 32l9-7v14l-9-7Z"/><circle cx="20" cy="30" r="1.5" fill="currentColor"/><path d="M28 24c2 4 2 12 0 16"/></svg>',
  roast: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="12" y="26" width="40" height="20" rx="8"/><path d="M20 34c3-3 7-3 10 0s7 3 10 0"/><path d="M24 19c0-2 2-3 2-5m12 5c0-2 2-3 2-5"/></svg>',
};

function buildDishWhatsAppUrl(dishName) {
  const message = `Olá! Gostaria de obter informações e reservar o prato ${dishName} na Padaria Variante. Podem informar-me sobre a disponibilidade?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createDishCard(dish) {
  const card = document.createElement('article');
  card.className = 'dish-card';

  const mediaWrapper = document.createElement('div');
  mediaWrapper.className = 'dish-media';

  if (dish.image) {
    const img = document.createElement('img');
    img.src = dish.image;
    img.alt = `${dish.name} — Padaria Variante`;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => {
      mediaWrapper.innerHTML = createArtworkHtml(dish);
    });
    mediaWrapper.appendChild(img);
  } else {
    mediaWrapper.innerHTML = createArtworkHtml(dish);
  }

  const body = document.createElement('div');
  body.className = 'dish-body';

  const meta = document.createElement('p');
  meta.className = 'card-meta-line';
  meta.textContent = dish.categoryLabel;

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = dish.name;

  const desc = document.createElement('p');
  desc.className = 'card-desc';
  desc.textContent = dish.description;

  const priceNote = document.createElement('p');
  priceNote.className = 'dish-price-note tabular-nums';
  priceNote.textContent = dish.priceLabel;

  const action = document.createElement('a');
  action.className = 'btn btn-dish';
  action.href = buildDishWhatsAppUrl(dish.name);
  action.target = '_blank';
  action.rel = 'noopener noreferrer';
  action.textContent = 'Reservar este prato';

  body.append(meta, title, desc, priceNote, action);
  card.append(mediaWrapper, body);
  return card;
}

function createArtworkHtml(dish) {
  const icon = MOTIF_ICONS[dish.motif] || MOTIF_ICONS.pot;
  return `
    <div class="dish-artwork">
      ${icon}
      <span class="dish-artwork-label">Cozinha Tradicional Portuguesa</span>
    </div>
  `;
}

function renderDishes(activeCategory) {
  const container = document.getElementById('dishes-grid');
  if (!container) return;

  const filtered =
    activeCategory === 'todos'
      ? DISHES
      : DISHES.filter((dish) => dish.categories.includes(activeCategory));

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();
  filtered.forEach((dish) => {
    fragment.appendChild(createDishCard(dish));
  });
  container.appendChild(fragment);
  container.scrollTo({ left: 0, behavior: 'smooth' });
}

function initCategoryTabs() {
  const tabs = document.querySelectorAll('.category-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => {
        item.classList.remove('is-active');
        item.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      const category = tab.dataset.category || 'todos';
      renderDishes(category);
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  const closeDrawer = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu de navegação');
    drawer.hidden = true;
  };

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isExpanded));
    toggle.setAttribute('aria-label', isExpanded ? 'Abrir menu de navegação' : 'Fechar menu de navegação');
    drawer.hidden = isExpanded;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

function initCarouselButtons() {
  const track = document.getElementById('dishes-grid');
  const prevBtn = document.getElementById('menu-prev');
  const nextBtn = document.getElementById('menu-next');
  if (!track || !prevBtn || !nextBtn) return;

  const scrollAmount = () => Math.max(280, Math.round(track.clientWidth * 0.84));

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
  });
}

function initStickyHeaderState() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

document.addEventListener('DOMContentLoaded', () => {
  renderDishes('todos');
  initCategoryTabs();
  initMobileMenu();
  initCarouselButtons();
  initStickyHeaderState();
});

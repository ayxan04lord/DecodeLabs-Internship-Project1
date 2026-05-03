// Search Modal functionality

const searchBtn = document.getElementById('searchBtn');

// All articles database
const allArticles = [
  {
    title: 'Building Accessible UIs from Day One',
    excerpt: 'Accessibility isn\'t an afterthought—it\'s a foundation. Discover how to build inclusive interfaces that work for everyone, from the first line of code.',
    author: 'Sarah Chen',
    readTime: '7 min read',
    badge: 'Accessibility',
    badgeClass: 'badge-accessibility',
    category: 'accessibility'
  },
  {
    title: 'CSS Grid vs Flexbox: When to Use Each',
    excerpt: 'Two powerful layout tools, one question: which one should you use? Master the decision-making process and level up your CSS game.',
    author: 'James Park',
    readTime: '5 min read',
    badge: 'CSS',
    badgeClass: 'badge-css',
    category: 'css'
  },
  {
    title: 'The Mobile-First Mindset Explained',
    excerpt: 'Mobile-first isn\'t just a buzzword—it\'s a philosophy that changes how you approach responsive design. Learn why starting small leads to better results.',
    author: 'Priya Nair',
    readTime: '4 min read',
    badge: 'Design',
    badgeClass: 'badge-design',
    category: 'design'
  },
  {
    title: 'JavaScript State Without a Framework',
    excerpt: 'You don\'t need Redux or Vuex to manage state effectively. Explore vanilla JavaScript patterns that scale and keep your code clean.',
    author: 'Tom Adeyemi',
    readTime: '6 min read',
    badge: 'JavaScript',
    badgeClass: 'badge-javascript',
    category: 'javascript'
  },
  {
    title: 'Color Theory for Frontend Developers',
    excerpt: 'Color isn\'t just decoration—it\'s communication. Understand the psychology and science behind effective color choices in web design.',
    author: 'Mia Torres',
    readTime: '8 min read',
    badge: 'Design',
    badgeClass: 'badge-design',
    category: 'design'
  },
  {
    title: 'Semantic HTML: Why It Matters in 2026',
    excerpt: 'Semantic HTML is the foundation of accessible, maintainable web. Learn why it matters and how to use it effectively in modern projects.',
    author: 'Alex Morgan',
    readTime: '3 min read',
    badge: 'HTML',
    badgeClass: 'badge-html',
    category: 'html'
  },
  {
    title: 'The Art of Writing Code That Humans Can Read',
    excerpt: 'Clean code isn\'t just about functionality—it\'s about communication. Learn the principles that transform your code from working to maintainable.',
    author: 'Alex Morgan',
    readTime: '6 min read',
    badge: 'Engineering',
    badgeClass: 'badge-engineering',
    category: 'engineering'
  }
];

// Create search modal
function createSearchModal() {
  const modal = document.createElement('div');
  modal.id = 'searchModal';
  modal.className = 'search-modal';
  modal.innerHTML = `
    <div class="search-modal-overlay"></div>
    <div class="search-modal-content">
      <div class="search-modal-header">
        <h2>Search Articles</h2>
        <button class="search-modal-close" aria-label="Close search">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <div class="search-modal-body">
        <form class="search-modal-form" id="searchModalForm">
          <div class="search-input-group">
            <svg class="search-input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="8" cy="8" r="6"></circle>
              <path d="M12 12l6 6"></path>
            </svg>
            <input 
              type="text" 
              id="searchModalInput" 
              class="search-modal-input" 
              placeholder="Search by title, author, or keyword..."
              autocomplete="off"
              aria-label="Search articles"
            >
          </div>

          <div class="search-modal-filters">
            <label class="search-filter-tag">
              <input type="checkbox" value="html" class="search-category-filter">
              <span>HTML</span>
            </label>
            <label class="search-filter-tag">
              <input type="checkbox" value="css" class="search-category-filter">
              <span>CSS</span>
            </label>
            <label class="search-filter-tag">
              <input type="checkbox" value="javascript" class="search-category-filter">
              <span>JavaScript</span>
            </label>
            <label class="search-filter-tag">
              <input type="checkbox" value="design" class="search-category-filter">
              <span>Design</span>
            </label>
            <label class="search-filter-tag">
              <input type="checkbox" value="accessibility" class="search-category-filter">
              <span>Accessibility</span>
            </label>
          </div>
        </form>

        <div class="search-modal-results" id="searchModalResults">
          <p class="search-modal-placeholder">Start typing to search...</p>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  return modal;
}

// Initialize search modal
let searchModal = null;

function initSearchModal() {
  if (!searchModal) {
    searchModal = createSearchModal();
    setupSearchModalEvents();
  }
}

function setupSearchModalEvents() {
  const modal = searchModal;
  const overlay = modal.querySelector('.search-modal-overlay');
  const closeBtn = modal.querySelector('.search-modal-close');
  const input = modal.querySelector('#searchModalInput');
  const form = modal.querySelector('#searchModalForm');
  const filters = modal.querySelectorAll('.search-category-filter');
  const resultsContainer = modal.querySelector('#searchModalResults');

  // Close modal
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  overlay.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);

  // Keyboard close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Search function
  function performSearch() {
    const query = input.value.toLowerCase();
    const selectedCategories = Array.from(filters)
      .filter(cb => cb.checked)
      .map(cb => cb.value);

    let results = allArticles.filter(article => {
      const matchesQuery = !query || 
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query) ||
        article.badge.toLowerCase().includes(query);

      const matchesCategory = selectedCategories.length === 0 || 
        selectedCategories.includes(article.category);

      return matchesQuery && matchesCategory;
    });

    displaySearchResults(results, query);
  }

  function displaySearchResults(results, query) {
    resultsContainer.innerHTML = '';

    if (results.length === 0) {
      resultsContainer.innerHTML = `
        <div class="search-no-results">
          <div class="search-no-results-icon">🔍</div>
          <p>${query ? `No articles found for "<strong>${query}</strong>"` : 'Start typing to search articles'}</p>
        </div>
      `;
      return;
    }

    const resultsList = document.createElement('div');
    resultsList.className = 'search-results-list';

    results.forEach((article, index) => {
      const resultItem = document.createElement('div');
      resultItem.className = 'search-result-item';
      resultItem.style.animationDelay = `${index * 0.05}s`;
      resultItem.innerHTML = `
        <div class="search-result-badge ${article.badgeClass}">${article.badge}</div>
        <div class="search-result-content">
          <h4 class="search-result-title">${article.title}</h4>
          <p class="search-result-excerpt">${article.excerpt}</p>
          <div class="search-result-meta">
            <span class="search-result-author">${article.author}</span>
            <span class="search-result-time">${article.readTime}</span>
          </div>
        </div>
      `;
      resultsList.appendChild(resultItem);
    });

    resultsContainer.appendChild(resultsList);
  }

  // Event listeners
  input.addEventListener('input', performSearch);
  filters.forEach(filter => {
    filter.addEventListener('change', performSearch);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
  });
}

// Open search modal
if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    initSearchModal();
    searchModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    searchModal.querySelector('#searchModalInput').focus();
  });
}

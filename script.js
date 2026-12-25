const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Optional content widgets are safely initialized only when present in the page.
const grid = document.querySelector('#article-grid');
const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('.filter')];
if (grid && search && filters.length) {
  const articles = [
    { category: 'herb', label: 'THẢO DƯỢC', title: 'Tìm hiểu cây thuốc Nam quanh ta', description: 'Khám phá tri thức về các loại cây quen thuộc và những lưu ý khi tìm hiểu, sử dụng.', icon: '❋', motif: '✳' },
    { category: 'wellness', label: 'DƯỠNG SINH', title: 'Bắt đầu ngày mới với sự chậm rãi', description: 'Gợi ý nhẹ nhàng để dành thời gian lắng nghe cơ thể mỗi ngày.', icon: '◌', motif: '☘' },
    { category: 'basics', label: 'KIẾN THỨC CƠ BẢN', title: 'Y học cổ truyền: những khái niệm đầu tiên', description: 'Khái niệm nền tảng và cách tiếp cận có hiểu biết.', icon: '⌘', motif: '❋' }
  ];
  let activeFilter = 'all';
  const render = () => {
    const term = search.value.trim().toLocaleLowerCase('vi');
    const visible = articles.filter(item => (activeFilter === 'all' || item.category === activeFilter) && `${item.title} ${item.description} ${item.label}`.toLocaleLowerCase('vi').includes(term));
    grid.innerHTML = visible.map(item => `<article class="article-card"><div class="article-art ${item.category}"><span class="article-tag">${item.label}</span><span class="art-shape">${item.icon}</span><span class="art-line">${item.motif}</span></div><div class="article-body"><h3>${item.title}</h3><p>${item.description}</p></div></article>`).join('');
    const empty = document.querySelector('.empty-state');
    if (empty) empty.hidden = visible.length > 0;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    activeFilter = button.dataset.filter || 'all';
    render();
  }));
  search.addEventListener('input', render);
  render();
}

// Keep the mobile navigation optional for the simplified landing page.
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));
}

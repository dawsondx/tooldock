document.addEventListener('DOMContentLoaded', () => {
  // Create the scroll helper container
  const scrollHelper = document.createElement('div');
  scrollHelper.className = 'scroll-helper';
  
  // Create Scroll to Top button
  const toTopBtn = document.createElement('button');
  toTopBtn.className = 'scroll-btn to-top';
  toTopBtn.title = '回到顶部';
  toTopBtn.innerHTML = `
    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  `;
  
  // Create Scroll to Bottom button
  const toBottomBtn = document.createElement('button');
  toBottomBtn.className = 'scroll-btn to-bottom';
  toBottomBtn.title = '直达底部';
  toBottomBtn.innerHTML = `
    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
  `;
  
  scrollHelper.appendChild(toTopBtn);
  scrollHelper.appendChild(toBottomBtn);
  document.body.appendChild(scrollHelper);
  
  // Logic
  const toggleButtons = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    const winHeight = window.innerHeight;
    
    // Show "To Top" if scrolled down > 300px
    if (scrollTop > 300) {
      toTopBtn.classList.add('visible');
    } else {
      toTopBtn.classList.remove('visible');
    }
    
    // Show "To Bottom" if not at bottom
    if (scrollTop + winHeight < docHeight - 100) {
      toBottomBtn.classList.add('visible');
    } else {
      toBottomBtn.classList.remove('visible');
    }
  };
  
  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  
  toBottomBtn.addEventListener('click', () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
  });
  
  window.addEventListener('scroll', toggleButtons);
  // Initial check
  toggleButtons();
});

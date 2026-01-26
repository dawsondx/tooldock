document.addEventListener('DOMContentLoaded', () => {
    const cardsContainer = document.getElementById('cards');
    if (!cardsContainer) return;

    const PAGE_SIZE = 24; // Initial number of items to show
    let currentLimit = PAGE_SIZE;
    let isProcessing = false;

    // Create "Load More" button
    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.className = 'primary-btn load-more-btn';
    loadMoreBtn.style.display = 'none';
    
    // Insert after cards container
    cardsContainer.parentNode.insertBefore(loadMoreBtn, cardsContainer.nextSibling);

    const updatePagination = () => {
        if (isProcessing) return;
        isProcessing = true;

        requestAnimationFrame(() => {
            const allCards = Array.from(cardsContainer.children);
            
            // 1. Identify which cards the App wants to show (not hidden by search filter)
            // We assume the app sets style.display = 'none' for filtered items
            const visibleByApp = allCards.filter(card => {
                // If it has hidden-by-pagination, we temporarily ignore that to check underlying state?
                // Actually, checking inline style.display is usually safe for "app logic" vs "our class logic"
                // provided our class uses !important and app uses inline styles.
                return card.style.display !== 'none';
            });

            // 2. Reset our pagination hiding on ALL cards first
            allCards.forEach(card => card.classList.remove('hidden-by-pagination'));

            // 3. Apply pagination to the "visibleByApp" subset
            if (visibleByApp.length > currentLimit) {
                visibleByApp.forEach((card, index) => {
                    if (index >= currentLimit) {
                        card.classList.add('hidden-by-pagination');
                    }
                });
                
                // Show button
                loadMoreBtn.style.display = 'block';
                loadMoreBtn.textContent = `加载更多 (${visibleByApp.length - currentLimit})`;
            } else {
                loadMoreBtn.style.display = 'none';
            }

            isProcessing = false;
        });
    };

    // Event: Load More Click
    loadMoreBtn.addEventListener('click', () => {
        currentLimit += PAGE_SIZE;
        updatePagination();
    });

    // Observer: Watch for DOM changes (Search filtering or Initial Load)
    const observer = new MutationObserver((mutations) => {
        // Filter out our own class mutations to avoid loops
        const meaningfulMutation = mutations.some(m => {
            if (m.type === 'childList') return true;
            if (m.type === 'attributes' && m.attributeName === 'style') return true;
            return false;
        });

        if (meaningfulMutation) {
            updatePagination();
        }
    });

    observer.observe(cardsContainer, {
        childList: true,
        attributes: true,
        attributeFilter: ['style'], // We only care if app changes style (display)
        subtree: false // Assuming cards are direct children
    });
    
    // Optional: Reset limit when search input changes?
    // For now, let's keep the limit persistent to avoid jarring jumps, 
    // or maybe reset it if the result set changes drastically.
    // Let's stick to simple behavior first.
});

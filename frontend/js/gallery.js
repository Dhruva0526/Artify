document.addEventListener('DOMContentLoaded', () => {
    /* --- 2. SELECTING ELEMENTS --- */
    const searchInput = document.querySelector('.search-input');
    const filterSelects = document.querySelectorAll('.filter-select');
    const categorySelect = filterSelects[0];
    const priceSelect = filterSelects[1]; // Price filter dropdown
    const sortSelect = document.querySelector('.sort-select'); // Sort dropdown
    
    const grid = document.getElementById('artwork-grid');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const visibleCountDisplay = document.getElementById('visible-count');
    
    // Cards ko array mein convert kiya taaki sorting easy ho
    let allCards = Array.from(document.querySelectorAll('.artwork-card'));

    /* --- 3. FILTER & SORT MASTER FUNCTION --- */
    function updateGallery() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = categorySelect.value.toLowerCase();
        const selectedPrice = priceSelect.value;
        const sortBy = sortSelect ? sortSelect.value : "Featured";

        // Filter Logic
        allCards.forEach(card => {
            const title = card.querySelector('.artwork-card__title').innerText.toLowerCase();
            const artist = card.querySelector('.artwork-card__artist').innerText.toLowerCase();
            const category = card.querySelector('.artwork-card__tag').innerText.toLowerCase();
            
            // Extract Price Number (₹15,000 -> 15000)
            const priceText = card.querySelector('.artwork-card__price').innerText;
            const priceValue = parseInt(priceText.replace(/[^\d]/g, ''));

            // Filter Conditions
            const matchesSearch = title.includes(searchTerm) || artist.includes(searchTerm);
            const matchesCategory = (selectedCategory === "all categories") || category.includes(selectedCategory);
            
            let matchesPrice = true;
            if (selectedPrice === "₹0 - ₹10,000") matchesPrice = priceValue <= 10000;
            else if (selectedPrice === "₹10,000 - ₹50,000") matchesPrice = priceValue > 10000 && priceValue <= 50000;
            else if (selectedPrice === "₹50,000+") matchesPrice = priceValue > 50000;

            if (matchesSearch && matchesCategory && matchesPrice) {
                card.classList.remove('filtered-out');
            } else {
                card.classList.add('filtered-out');
            }
        });

        // Sorting Logic
        const visibleCards = allCards.filter(card => !card.classList.contains('filtered-out'));

        if (sortBy === "Price: Low to High") {
            visibleCards.sort((a, b) => getPrice(a) - getPrice(b));
        } else if (sortBy === "Price: High to Low") {
            visibleCards.sort((a, b) => getPrice(b) - getPrice(a)); // B minus A for High to Low
        } else if (sortBy === "Newest") {
            // Hum assume kar rahe hain ki data-id hi creation order hai
            visibleCards.sort((a, b) => b.dataset.id - a.dataset.id);
        }

        // DOM Update
        grid.innerHTML = "";
        visibleCards.forEach(card => grid.appendChild(card));

        // Load More handling during search
        if (searchTerm !== "" || selectedCategory !== "all categories" || selectedPrice !== "All Prices") {
            visibleCards.forEach(card => card.style.display = "block");
            if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        } else {
            applyLoadMoreLogic();
        }

        if (visibleCountDisplay) visibleCountDisplay.textContent = visibleCards.length;
    }

    // Helper: Price nikalne ke liye
    function getPrice(card) {
        return parseInt(card.querySelector('.artwork-card__price').innerText.replace(/[^\d]/g, ''));
    }

    /* --- 4. LOAD MORE LOGIC --- */
    let currentVisible = 8;
    function applyLoadMoreLogic() {
        allCards.forEach((card, index) => {
            if (!card.classList.contains('filtered-out')) {
                card.style.display = (index < currentVisible) ? "block" : "none";
                if (index >= currentVisible) card.classList.add('hidden');
                else card.classList.remove('hidden');
            }
        });
        
        if (loadMoreBtn) {
            loadMoreBtn.style.display = (currentVisible < allCards.length) ? 'block' : 'none';
        }
    }

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            currentVisible += 8;
            updateGallery();
        });
    }

    /* --- EVENT LISTENERS --- */
    searchInput.addEventListener('input', updateGallery);
    categorySelect.addEventListener('change', updateGallery);
    priceSelect.addEventListener('change', updateGallery);
    if (sortSelect) sortSelect.addEventListener('change', updateGallery);

    // Initial Run
    updateGallery();
});

/* --- 5. FAVORITE TOGGLE --- */
function toggleFavorite(button) {
    if (!window.isLoggedIn) {
        if (typeof openLogin === "function") openLogin();
        else alert("Please Login First");
        return;
    }
    const icon = button.querySelector('i');
    icon.classList.toggle('fas');
    icon.classList.toggle('far');
    button.classList.toggle('active');
}
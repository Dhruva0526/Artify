document.addEventListener('DOMContentLoaded', function() {

    // --- 2. Live Search & Filter Logic ---
    const searchInput = document.querySelector('.search-input');
    const filterSelect = document.querySelector('.filter-select');
    const artistCards = document.querySelectorAll('.artist-card');
    const resultsCount = document.querySelector('.results-count');

    function filterArtists() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedSpecialty = filterSelect.value.toLowerCase();
        let visibleCount = 0;

        artistCards.forEach(card => {
            const name = card.querySelector('.artist-card__name').innerText.toLowerCase();
            const specialty = card.querySelector('.artist-card__specialty').innerText.toLowerCase();

            const matchesSearch = name.includes(searchTerm);
            const matchesSpecialty = selectedSpecialty === "" || specialty.includes(selectedSpecialty);

            if (matchesSearch && matchesSpecialty) {
                card.style.display = "flex";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        if (resultsCount) {
            resultsCount.innerText = `${visibleCount} artists found`;
        }
    }

    if (searchInput) searchInput.addEventListener('input', filterArtists);
    if (filterSelect) filterSelect.addEventListener('change', filterArtists);

    // --- 3. View Profile + Login Guard (MERGED HERE) ---
    const viewProfileButtons = document.querySelectorAll('.button-view-profile');

    viewProfileButtons.forEach(button => {
        button.addEventListener('click', (e) => {

            // 🔐 LOGIN CHECK - Important
            // if (localStorage.getItem("isLoggedIn") !== "true") {
            //     openLogin(); // auth modal
            //     return; // STOP further execution
            // }

            // ✅ USER LOGGED IN → CONTINUE
            const artistCard = e.target.closest('.artist-card');

            const artistName = artistCard
                .querySelector('.artist-card__name')
                .innerText.trim();

            const artistImg = artistCard
                .querySelector('.artist-card__image-container img')
                .src;

            const params = new URLSearchParams();
            params.append('artist', artistName);
            params.append('img', artistImg);

            window.location.href = `artist-detail.html?${params.toString()}`;
        });
    });
});

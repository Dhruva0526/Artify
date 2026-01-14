document.addEventListener('DOMContentLoaded', () => {
    /* --- 1. SELECTORS --- */
    const followBtn = document.getElementById('followBtn');
    const shareBtn = document.querySelector('.btn-icon'); // Share button
    const avatarImg = document.querySelector('.main-avatar');
    const nameHeader = document.querySelector('.name-section h1');
    const grid = document.getElementById('artist-works');

    /* --- 2. ARTIST DATABASE --- */
    const artistsData = {
        "Dhruv Sagar": {
            specialty: "Landscape Specialist",
            location: "Jaipur, India",
            bio: "Specializing in Himalayan landscapes and abstract oil paintings.",
            image: "../assets/images/profile/dhruv.JPG", 
            portfolio: [
                { title: "Sunset Dreams", price: "₹15,000", img: "../assets/images/artwork/sunset.jpeg" },
                { title: "Nature's Canvas", price: "₹18,000", img: "../assets/images/artwork/nature.jpeg" }
            ]
        }
    };

    /* --- 3. DYNAMIC DATA LOADING --- */
    const params = new URLSearchParams(window.location.search);
    const selectedName = params.get('artist');
    const selectedImg = params.get('img'); 

    if (selectedName && artistsData[selectedName]) {
        const data = artistsData[selectedName];

        // Name update
        if (nameHeader) nameHeader.innerText = selectedName;

        // IMAGE FIX: 
        if (avatarImg) {
            // Agar URL se image aayi hai toh wo, varna database wali, varna placeholder
            const finalImgPath = selectedImg ? decodeURIComponent(selectedImg) : data.image;
            avatarImg.src = finalImgPath;

            // Agar image load na ho (path error), toh placeholder dikhao
            avatarImg.onerror = () => {
                avatarImg.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(selectedName);
            };
        }

        // Portfolio load logic (Same as before)
        if (grid) {
            grid.innerHTML = data.portfolio.map(item => `
                <div class="art-card">
                    <img src="${item.img}" alt="${item.title}">
                    <div class="art-info">
                        <h3>${item.title}</h3>
                        <p>${item.price}</p>
                    </div>
                </div>
            `).join('');
        }
    }

    /* --- 4. FOLLOW BUTTON --- */
    if (followBtn) {
        followBtn.addEventListener('click', () => {
            const isFollowing = followBtn.innerText === "Following";
            followBtn.innerText = isFollowing ? "Follow" : "Following";
            followBtn.style.background = isFollowing ? "#2563eb" : "#10b981";
        });
    }

    /* --- 5. SHARE FUNCTIONALITY (FIXED) --- */
    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            const shareData = {
                title: nameHeader ? nameHeader.innerText : 'Artist Profile',
                text: 'Check out this amazing artist on our Gallery!',
                url: window.location.href
            };

            try {
                if (navigator.share) {
                    await navigator.share(shareData); // Mobile sharing
                } else {
                    // Desktop par link copy kar dega
                    await navigator.clipboard.writeText(window.location.href);
                    alert('Profile link copied to clipboard!');
                }
            } catch (err) {
                console.log('Error sharing:', err);
            }
        });
    }
});
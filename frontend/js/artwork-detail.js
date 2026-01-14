document.addEventListener('DOMContentLoaded', () => {
    // 1. Data Object
    const artworks = {
        "1": {
            title: "Sunset Dreams",
            artist: "Dhruv Sagar",
            price: "₹15,000",
            image: "../assets/images/artwork/sunset.jpeg",
            medium: "Acrylic on Canvas",
            dimensions: "24 x 36 inches"
        },
        "2": {
            title: "SuperHero Mashup",
            artist: "Mike Chen",
            price: "₹12,000",
            image: "../assets/images/artwork/modern.jpg",
            medium: "Digital Print",
            dimensions: "18 x 24 inches"
        }
    };

    // 2. URL Params Check
    const urlParams = new URLSearchParams(window.location.search);
    const artworkId = urlParams.get('id');

    console.log("Artwork ID found:", artworkId); // Debugging ke liye

    // 3. Page Update Logic
    if (artworkId && artworks[artworkId]) {
        const data = artworks[artworkId];
        
        // Element Selection
        const title = document.querySelector('.product-info h1'); // Aapka h1 selector
        const artist = document.querySelector('.artist-name span');
        const price = document.querySelector('.price');
        const image = document.querySelector('.product-image img');
        const specs = document.querySelectorAll('.spec-value');

        // Text Content Update
        if(title) title.innerText = data.title;
        if(artist) artist.innerText = data.artist;
        if(price) price.innerText = data.price;
        if(image) image.src = data.image;
        
        // Specs Update (Table values)
        if(specs.length >= 2) {
            specs[0].innerText = data.medium;
            specs[1].innerText = data.dimensions;
        }
    } else {
        console.error("No artwork found for ID:", artworkId);
    }
});
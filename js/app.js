// --- Dashboard Logic ---

const initDashboard = () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = 'index.html';
        return;
    }

    // Set user name
    document.getElementById('userName').innerText = user.firstName;

    // Show admin link if role is admin
    if (user.role === 'admin') {
        const adminLink = document.getElementById('adminLink');
        if (adminLink) adminLink.classList.remove('hidden');
    }

    const tabRecommend = document.getElementById('tabRecommend');
    const tabSearch = document.getElementById('tabSearch');
    const recommendSection = document.getElementById('recommendSection');
    const searchSection = document.getElementById('searchSection');

    tabRecommend.onclick = () => {
        tabRecommend.classList.add('active');
        tabSearch.classList.remove('active');
        recommendSection.classList.remove('hidden');
        searchSection.classList.add('hidden');
    };

    tabSearch.onclick = () => {
        tabSearch.classList.add('active');
        tabRecommend.classList.remove('active');
        searchSection.classList.remove('hidden');
        recommendSection.classList.add('hidden');
        renderSearch(''); // Render all by default
    };

    // Logout
    document.getElementById('logoutBtn').onclick = () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    };

    // --- Accessibility Logic ---
    const body = document.body;
    const toggleDarkMode = document.getElementById('toggleDarkMode');
    const toggleContrast = document.getElementById('toggleContrast');
    const increaseText = document.getElementById('increaseText');
    const decreaseText = document.getElementById('decreaseText');
    const speakBtn = document.getElementById('speakBtn');

    const loadA11y = () => {
        if (localStorage.getItem('dark-mode') === 'true') body.classList.add('dark-mode');
        if (localStorage.getItem('high-contrast') === 'true') body.classList.add('high-contrast');
        if (localStorage.getItem('large-text') === 'true') body.classList.add('large-text');
    };

    const toggleA11y = (key, className) => {
        const isActive = body.classList.toggle(className);
        localStorage.setItem(key, isActive);
    };

    toggleDarkMode.onclick = () => toggleA11y('dark-mode', 'dark-mode');
    toggleContrast.onclick = () => toggleA11y('high-contrast', 'high-contrast');
    increaseText.onclick = () => { body.classList.add('large-text'); localStorage.setItem('large-text', 'true'); };
    decreaseText.onclick = () => { body.classList.remove('large-text'); localStorage.setItem('large-text', 'false'); };

    speakBtn.onclick = () => {
        const selection = window.getSelection().toString();
        if (selection) {
            const utterance = new SpeechSynthesisUtterance(selection);
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Please select some text to speak!');
        }
    };

    loadA11y();

    // --- Recommendation Logic ---
    const recommendForm = document.getElementById('recommendForm');
    const recommendationCards = document.getElementById('recommendationCards');

    recommendForm.onsubmit = (e) => {
        e.preventDefault();
        const data = new FormData(recommendForm);
        const climate = data.get('climate');
        const budget = data.get('budget');
        const type = data.get('type');

        // Simple Rule-Based Filter
        const recommendations = window.touristPlaces.filter(place => {
            let score = 0;
            if (place.climate === climate) score += 2;
            if (place.budget === budget) score += 2;
            if (place.type === type) score += 3;
            return score >= 4; // Arbitrary score threshold
        }).slice(0, 3); // Top 3

        renderCards(recommendations, recommendationCards);
    };

    // --- Search Logic ---
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    searchInput.oninput = (e) => {
        renderSearch(e.target.value.toLowerCase());
    };

    const renderSearch = (query) => {
        const filtered = window.touristPlaces.filter(place => 
            place.name.toLowerCase().includes(query) ||
            place.city.toLowerCase().includes(query) ||
            place.country.toLowerCase().includes(query)
        );
        renderCards(filtered, searchResults);
    };

    // --- Card Rendering Utility ---
    const renderCards = (places, container) => {
        container.innerHTML = '';
        if (places.length === 0) {
            container.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">No matching places found. Try different criteria!</p>';
            return;
        }

        places.forEach(place => {
            const card = document.createElement('div');
            card.className = 'place-card';
            card.innerHTML = `
                <img src="${place.image}" alt="${place.name}" onerror="this.src='https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1'">
                <div class="place-info">
                    <span class="place-tag">${place.type}</span>
                    <h3>${place.name}</h3>
                    <p>${place.city}, ${place.country}</p>
                    <p style="font-size:0.9rem; margin-top:0.5rem; color:#666;">${place.description.substring(0, 80)}...</p>
                    <button class="btn-primary mt-2" onclick="showDetails('${place.id}')">View Details</button>
                </div>

            `;
            container.appendChild(card);
        });
    };

    // Global helper for Modal
    window.showDetails = (id) => {
        const place = window.touristPlaces.find(p => p.id === id);
        const modal = document.getElementById('detailsModal');
        const body = document.getElementById('modalBody');

        body.innerHTML = `
            <img src="${place.image}" alt="${place.name}" style="width:100%; border-radius:12px; margin-bottom:1.5rem;" onerror="this.src='https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1'">
            <h2>${place.name}</h2>
            <p><strong>Location:</strong> ${place.city}, ${place.country}</p>
            <p><strong>Type:</strong> ${place.type.toUpperCase()}</p>
            <p><strong>Budget:</strong> ${place.budget.toUpperCase()}</p>
            <div style="margin-top:1.5rem;">
                <h4>📅 Planned Itinerary</h4>
                <ul style="margin-top:0.5rem; padding-left:1.2rem; font-size: 0.95rem;">
                    ${(place.itinerary || 'No itinerary available.').split('\n').map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            <p style="margin-top:1rem;">${place.description}</p>

            <div style="display:flex; gap:1rem; margin-top:2rem;">
                <a href="${place.mapLink}" target="_blank" class="btn-primary" style="text-align:center;">View on Google Maps</a>
                <button onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('${place.description}'))" class="icon-btn">🔊 Read Description</button>
            </div>
        `;

        modal.classList.remove('hidden');
    };

    document.getElementById('closeModal').onclick = () => {
        document.getElementById('detailsModal').classList.add('hidden');
        window.speechSynthesis.cancel();
    };

    // Initialize search with all places
    renderSearch('');
};

initDashboard();

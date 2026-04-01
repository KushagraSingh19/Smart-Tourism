// --- Admin Panel Logic ---

const initAdmin = () => {
    // Check if user is admin
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.role !== 'admin') {
        alert('Unauthorized access. Admin only.');
        window.location.href = 'index.html';
        return;
    }

    const form = document.getElementById('addPlaceForm');
    const listBody = document.getElementById('adminListBody');
    const logoutBtn = document.getElementById('logoutBtn');
    const resetDataBtn = document.getElementById('resetDataBtn');

    // Reset Data logic
    resetDataBtn.onclick = () => {
        if (!confirm('Are you sure you want to reset all data to defaults? This will delete your custom places.')) return;
        localStorage.removeItem('touristPlaces');
        location.reload(); // Re-initialize with DEFAULT_PLACES via data.js
    };


    // Logout logic
    logoutBtn.onclick = () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    };

    // Load and render places
    const loadPlaces = () => {
        const places = JSON.parse(localStorage.getItem('touristPlaces') || '[]');
        renderList(places);
    };

    const renderList = (places) => {
        listBody.innerHTML = '';
        places.forEach((place) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${place.name}</strong></td>
                <td>${place.city}, ${place.country}</td>
                <td><span class="place-tag">${place.type}</span></td>
                <td><button class="btn-delete" onclick="deletePlace('${place.id}')">Delete</button></td>
            `;
            listBody.appendChild(tr);
        });
    };

    // Delete place
    window.deletePlace = (id) => {
        if (!confirm('Are you sure you want to delete this destination?')) return;
        
        let places = JSON.parse(localStorage.getItem('touristPlaces') || '[]');
        places = places.filter(p => p.id !== id);
        localStorage.setItem('touristPlaces', JSON.stringify(places));
        loadPlaces();
    };

    // Add place
    form.onsubmit = (e) => {
        e.preventDefault();
        
        const newPlace = {
            id: 'place-' + Date.now(),
            name: document.getElementById('pName').value,
            city: document.getElementById('pCity').value,
            country: document.getElementById('pCountry').value,
            image: document.getElementById('pImage').value,
            description: document.getElementById('pDesc').value,
            itinerary: document.getElementById('pItinerary').value,
            climate: document.getElementById('pClimate').value,

            budget: document.getElementById('pBudget').value,
            type: document.getElementById('pType').value,
            mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(document.getElementById('pName').value)}`
        };

        const places = JSON.parse(localStorage.getItem('touristPlaces') || '[]');
        places.push(newPlace);
        localStorage.setItem('touristPlaces', JSON.stringify(places));
        
        form.reset();
        loadPlaces();
        alert('Destination added successfully!');
    };

    loadPlaces();
};

initAdmin();

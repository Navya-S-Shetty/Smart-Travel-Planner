
// 1. Unsplash API Key
const UNSPLASH_ACCESS_KEY = 'YOUR_UNSPLASH_ACCESS_KEY';


// 2. Destination data
const destinations = [
    {
        name: "Coastal Soul",
        query: "Mangalore beach coastal view",
        sub: "Mangalore, Udupi, Murudeshwar"
    },
    {
        name: "Ancient Stones",
        query: "Hampi stone chariot temple",
        sub: "Hampi, Badami, Aihole"
    },
    {
        name: "Coffee Trails",
        query: "Coorg beauty",
        sub: "Coorg"
    },
    {
        name: "Misty Peaks",
        query: "Chikmagalur nature",
        sub: "Chikmagalur"
    },
    {
        name: "Wild West",
        query: "Dandeli",
        sub: "Dandeli, Gokarna, Karwar"
    },
    {
        name: "Royal Deccan",
        query: "Mysore Palace",
        sub: "Mysore, Belur, Halebidu"
    },
    {
        name: "The Metro Pulse",
        query: "Bangalore city",
        sub: "Bangalore, Nandi Hills"
    }
];


// 3. Fetch images from Unsplash
async function fetchImage(query) {
    try {
        const response = await fetch(
            `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&client_id=${UNSPLASH_ACCESS_KEY}&per_page=1`
        );

        if (!response.ok) {
            throw new Error("Image fetching failed");
        }

        const data = await response.json();

        return data.results[0]?.urls?.regular ||
            "https://images.unsplash.com/photo-1590496793907-3997e993772a";

    } catch (error) {
        console.log(error);
        return "https://images.unsplash.com/photo-1590496793907-3997e993772a";
    }
}


// 4. Dynamically display destination cards
async function renderGrid() {
    const grid = document.getElementById('exploreGrid');

    const cards = await Promise.all(
        destinations.map(async (place) => {

            const image = await fetchImage(place.query);

            return `
                <div class="p-card">
                    <img src="${image}" alt="${place.name}">

                    <div class="card-overlay">
                        <h3>${place.name}</h3>
                        <p>${place.sub}</p>

                        <button class="generate-btn"
                            onclick="generateItinerary('${place.name}')">
                            Generate Itinerary
                        </button>
                    </div>
                </div>
            `;
        })
    );

    grid.innerHTML = cards.join('');
}


// 5. Fetch logged-in username
async function loadUser() {
    try {
        const response = await fetch('/api/user/me');

        if (!response.ok) {
            throw new Error("User not logged in");
        }

        const username = await response.text();

        document.getElementById('usernameDisplay').innerText =
            `Welcome, ${username}`;

    } catch (error) {
        document.getElementById('usernameDisplay').innerText =
            "Welcome, Guest Planner";
    }
}


// 6. Navigate to Plan Details
function generateItinerary(place) {
    window.location.href =
        `/plan-details.html?city=${encodeURIComponent(place)}`;
}


// 7. Execute when page loads
window.onload = async function() {
    await loadUser();
    await renderGrid();
};


// 1. CONFIGURATION: Unsplash API Key

const UNSPLASH_ACCESS_KEY = 'Dsk5Adot27q56wpyCMMmns2cnSTYoKZUwOiDD1nh3QM';


// 2. DESTINATION DATA

const clusters = [

    {
        id: 1,
        name: "Coastal Soul",
        categories: ["beaches", "temple"],
        days: 3,
        query: "Mangalore beach coastal view",
        sub: "Mangalore, Udupi, Murudeshwar"
    },

    {
        id: 2,
        name: "Ancient Stones",
        categories: ["heritage", "temple"],
        days: 4,
        query: "Hampi stone chariot temple",
        sub: "Hampi, Badami, Aihole"
    },

    {
        id: 3,
        name: "Coffee Trails",
        categories: ["nature"],
        days: 2,
        query: "Coorg beauty",
        sub: "Coorg"
    },

    {
        id: 4,
        name: "Misty Peaks",
        categories: ["nature"],
        days: 2,
        query: "Chikmagalur nature",
        sub: "Chikmagalur"
    },

    {
        id: 5,
        name: "Wild West",
        categories: ["beaches", "adventure"],
        days: 3,
        query: "Dandeli",
        sub: "Dandeli, Gokarna, Karwar"
    },

    {
        id: 6,
        name: "Royal Deccan",
        categories: ["heritage"],
        days: 3,
        query: "Mysore Palace",
        sub: "Mysore, Belur, Halebidu"
    },

    {
        id: 7,
        name: "The Metro Pulse",
        categories: ["nature", "adventure"],
        days: 2,
        query: "Bangalore city",
        sub: "Bangalore, Nandi Hills"
    }

];


// 3. FETCH IMAGES FROM UNSPLASH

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

    } catch (err) {

        console.error("Unsplash Fetch Failed:", err);

        return "https://images.unsplash.com/photo-1590496793907-3997e993772a";

    }

}


// 4. DISPLAY DESTINATION CARDS

async function renderGrid(filter) {

    const grid = document.getElementById('exploreGrid');

    grid.innerHTML =
        '<p style="color:white; grid-column:1/-1; text-align:center;">Fetching curated images...</p>';

    const filtered = filter === 'all'
        ? clusters
        : clusters.filter(c => c.categories.includes(filter));

    const cardsHtml = await Promise.all(

        filtered.map(async (c) => {

            const imageUrl = await fetchImage(c.query);

            return `
                <div class="p-card">

                    <img src="${imageUrl}" alt="${c.name}">

                    <div class="card-overlay">

                        <h3>${c.name}</h3>

                        <p>
                            <i class="fa-solid fa-location-dot"></i>
                            ${c.sub}
                        </p>

                        <div class="card-actions">

                            <button class="explore-btn"
                                onclick="handleExplore('${c.name}')">

                                Generate Itinerary
                                <i class="fa-solid fa-wand-magic-sparkles"></i>

                            </button>

                        </div>

                    </div>

                </div>
            `;

        })

    );

    grid.innerHTML = cardsHtml.join('');

}


// 5. CHECK LOGGED-IN USER

async function loadUser() {

    try {

        const response = await fetch('/api/user/me');

        if (!response.ok) {
            throw new Error("User not logged in");
        }

        const name = await response.text();

        const usernameDisplay =
            document.getElementById('usernameDisplay');

        const logoutBtn =
            document.getElementById('logoutBtn');

        if (name && name !== "Guest Planner") {

            usernameDisplay.innerHTML =
                '<i class="fa-solid fa-user-circle"></i>';

            usernameDisplay.appendChild(
                document.createTextNode(` ${name}`)
            );

            if (logoutBtn) {
                logoutBtn.style.display = "inline-block";
            }

        } else {

            usernameDisplay.innerHTML =
                '<i class="fa-solid fa-user-circle"></i> Guest Planner';

            if (logoutBtn) {
                logoutBtn.style.display = "none";
            }

        }

    } catch (err) {

        console.log("Not logged in.");

        document.getElementById('usernameDisplay').innerHTML =
            '<i class="fa-solid fa-user-circle"></i> Guest Planner';

    }

}


// 6. CATEGORY FILTER CLICKS

document.querySelectorAll('.filter-btn').forEach(btn => {

    btn.onclick = () => {

        document.querySelector('.filter-btn.active')
            .classList.remove('active');

        btn.classList.add('active');

        renderGrid(btn.dataset.filter);

    };

});


// 7. REDIRECT TO PLAN DETAILS PAGE

function goToPlanDetails(cityName) {

    window.location.href =
        `/plan-details.html?city=${encodeURIComponent(cityName)}`;

}


// 8. SELECT DESTINATION AND GENERATE ITINERARY

function handleExplore(clusterName) {

    const mapping = {

        "Coastal Soul": "Coastal Karnataka",

        "Ancient Stones": "Hampi",

        "Coffee Trails": "Coorg",

        "Misty Peaks": "Chikkamagaluru",

        "Wild West": "Uttara Kannada",

        "Royal Deccan": "Mysore",

        "The Metro Pulse": "Bangalore"

    };

    const city = mapping[clusterName];

    if (city) {
        goToPlanDetails(city);
    }

}




window.onload = async () => {

    await loadUser();

    renderGrid('all');

};

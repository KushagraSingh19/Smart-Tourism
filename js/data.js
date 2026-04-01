// --- Dynamic Data Management from localStorage ---

const DEFAULT_PLACES = [
    {
        id: "eiffel-1",
        name: "Eiffel Tower",
        city: "Paris",
        country: "France",
        type: "culture",
        budget: "medium",
        climate: "warm",
        group: "family",
        image: "assets/eiffel.png",
        description: "The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France.",
        itinerary: "Day 1: Arrive in Paris, Evening Seine River Cruise\nDay 2: Morning Eiffel Tower visit, Afternoon Louvre Museum\nDay 3: Montmartre exploration and Notre-Dame Cathedral",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Eiffel+Tower+Paris"
    },
    {
        id: "grand-2",
        name: "Grand Canyon",
        city: "Arizona",
        country: "USA",
        type: "adventure",
        budget: "high",
        climate: "warm",
        group: "friends",
        image: "assets/grand_canyon.png",
        description: "The Grand Canyon in Arizona is a natural formation distinguished by layered bands of red rock, revealing millions of years of geological history.",
        itinerary: "Day 1: South Rim orientation and sunset photography\nDay 2: Guided hike into the Bright Angel Trail\nDay 3: Helicopter tour and Desert View Drive",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Grand+Canyon+Arizona"
    },
    {
        id: "taj-3",
        name: "Taj Mahal",
        city: "Agra",
        country: "India",
        type: "religious",
        budget: "medium",
        climate: "warm",
        group: "family",
        image: "assets/taj_mahal.png",
        description: "The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra.",
        itinerary: "Day 1: Sunrise visit to the Taj Mahal, Breakfast at local cafe\nDay 2: Agra Fort and Mehtab Bagh (view from riverbank)\nDay 3: Local handicraft shopping and Fatehpur Sikri excursion",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Taj+Mahal+Agra"
    },
    {
        id: "santorini-4",
        name: "Santorini",
        city: "Oia",
        country: "Greece",
        type: "relaxation",
        budget: "high",
        climate: "warm",
        group: "friends",
        image: "assets/santorini.png",
        description: "Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape.",
        itinerary: "Day 1: Arrival in Oia, Sunset dinner overlooking the caldera\nDay 2: Boat trip to Volcano and Hot Springs\nDay 3: Beach relaxation at Red Beach and Wine tasting",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Oia+Santorini"
    },
    {
        id: "swiss-5",
        name: "Swiss Alps",
        city: "Interlaken",
        country: "Switzerland",
        type: "adventure",
        budget: "high",
        climate: "cold",
        group: "family",
        image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e",
        description: "The Swiss Alps are a major mountain range in Switzerland, known for skiing and hiking.",
        itinerary: "Day 1: Train arrival in Interlaken, Lake Brienz cruise\nDay 2: Jungfraujoch 'Top of Europe' excursion\nDay 3: Cable car to Grindelwald-First and hiking",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Swiss+Alps+Interlaken"
    },
    {
        id: "kyoto-6",
        name: "Kyoto Temples",
        city: "Kyoto",
        country: "Japan",
        type: "religious",
        budget: "medium",
        climate: "warm",
        group: "solo",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
        description: "Kyoto is famous for its numerous classical Buddhist temples, as well as gardens, imperial palaces, Shinto shrines and traditional wooden houses.",
        itinerary: "Day 1: Fushimi Inari-taisha (10,000 gates) and Gion district\nDay 2: Arashiyama Bamboo Grove and Kinkaku-ji (Golden Pavilion)\nDay 3: Kiyomizu-dera temple and traditional tea ceremony",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Kyoto+Japan"
    },
    {
        id: "boracay-7",
        name: "Boracay Island",
        city: "Aklan",
        country: "Philippines",
        type: "relaxation",
        budget: "low",
        climate: "warm",
        group: "friends",
        image: "https://images.unsplash.com/photo-1540202404-a2f290328296",
        description: "Boracay is a small island in the central Philippines. It's known for its resorts and beaches.",
        itinerary: "Day 1: Arrival and relaxation at White Beach\nDay 2: Island hopping tour around Ilig-Iligan and Puka Beach\nDay 3: Paraw sailing and beach party at Station 2",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Boracay+Island"
    },
    {
        id: "central-8",
        name: "Central Park",
        city: "New York",
        country: "USA",
        type: "nature",
        budget: "low",
        climate: "warm",
        group: "family",
        image: "https://images.unsplash.com/photo-1544211151-54ae6c83696a",
        description: "Central Park is an urban park in New York City located between the Upper West and Upper East Sides of Manhattan.",
        itinerary: "Morning: Bethesda Terrace Visit & Row Boating\nAfternoon: Picnic at Sheep Meadow & Bow Bridge walk\nEvening: Bethesda Fountain sunset views",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Central+Park+New+York"
    }
];


const initData = () => {
    const existing = localStorage.getItem('touristPlaces');
    if (!existing) {
        localStorage.setItem('touristPlaces', JSON.stringify(DEFAULT_PLACES));
        window.touristPlaces = DEFAULT_PLACES;
    } else {
        window.touristPlaces = JSON.parse(existing);
    }
};

initData();


document.addEventListener('DOMContentLoaded', () => {
    const talksData = [
        {
            "time": "10:00 AM",
            "title": "Opening Keynote: The Future of AI",
            "speakers": ["Dr. Anya Sharma"],
            "category": ["AI", "Keynote"],
            "duration": "1 hour",
            "description": "An insightful look into the advancements and ethical considerations of artificial intelligence."
        },
        {
            "time": "11:10 AM",
            "title": "WebAssembly Beyond the Browser",
            "speakers": ["Ben Carter", "Dr. Lena Petrova"],
            "category": ["Web Development", "Performance"],
            "duration": "1 hour",
            "description": "Exploring new use cases for WebAssembly in serverless, edge computing, and desktop applications."
        },
        {
            "time": "12:20 PM",
            "title": "Secure Coding Practices in Node.js",
            "speakers": ["Chloe Davis"],
            "category": ["Security", "Node.js", "Backend"],
            "duration": "1 hour",
            "description": "Best practices and common pitfalls to avoid when developing secure Node.js applications."
        },
        {
            "time": "01:20 PM",
            "title": "Lunch Break",
            "speakers": [],
            "category": ["Break"],
            "duration": "1 hour",
            "description": "Enjoy a delicious lunch and network with fellow attendees!"
        },
        {
            "time": "02:20 PM",
            "title": "Introduction to Quantum Computing",
            "speakers": ["Dr. David Chen"],
            "category": ["Quantum Computing", "Emerging Tech"],
            "duration": "1 hour",
            "description": "A beginner-friendly overview of quantum mechanics and its applications in computing."
        },
        {
            "time": "03:30 PM",
            "title": "Modern Frontend Tooling with Vite",
            "speakers": ["Emily White"],
            "category": ["Frontend", "Tooling", "Web Development"],
            "duration": "1 hour",
            "description": "Boost your development workflow with Vite: faster build times, hot module replacement, and more."
        },
        {
            "time": "04:40 PM",
            "title": "Data Visualization with D3.js",
            "speakers": ["Frank Green", "Grace Hall"],
            "category": ["Data Science", "Frontend", "Visualization"],
            "duration": "1 hour",
            "description": "Mastering the art of creating interactive and stunning data visualizations with D3.js."
        }
    ];

    const scheduleContainer = document.getElementById('schedule');
    const categorySearchInput = document.getElementById('categorySearch');
    const clearSearchButton = document.getElementById('clearSearch');

    function renderSchedule(filterCategory = '') {
        scheduleContainer.innerHTML = ''; // Clear current schedule

        const filteredTalks = talksData.filter(talk => {
            if (!filterCategory) return true; // Show all if no filter
            return talk.category.some(cat => cat.toLowerCase().includes(filterCategory.toLowerCase()));
        });

        if (filteredTalks.length === 0) {
            scheduleContainer.innerHTML = '<p>No talks found for this category.</p>';
            return;
        }

        filteredTalks.forEach(talk => {
            const talkCard = document.createElement('div');
            talkCard.classList.add('talk-card');
            if (talk.category.includes('Break')) {
                talkCard.classList.add('talk-break');
            }

            talkCard.innerHTML = `
                <div class="talk-time">${talk.time}</div>
                <div class="talk-details">
                    <h2 class="talk-title">${talk.title}</h2>
                    ${talk.speakers.length > 0 ? `<p class="talk-speakers">Speakers: ${talk.speakers.join(', ')}</p>` : ''}
                    <p class="talk-description">${talk.description}</p>
                    <div class="talk-categories">
                        ${talk.category.map(cat => `<span>${cat}</span>`).join('')}
                    </div>
                </div>
            `;
            scheduleContainer.appendChild(talkCard);
        });
    }

    // Initial render
    renderSchedule();

    // Event listener for search input
    categorySearchInput.addEventListener('input', (event) => {
        renderSchedule(event.target.value);
    });

    // Event listener for clear search button
    clearSearchButton.addEventListener('click', () => {
        categorySearchInput.value = '';
        renderSchedule();
    });
});

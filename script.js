// === MASSIVE DATABASE (Simulating a premium backend) ===
// Each mood has specific colors, and arrays of highly detailed recommendations.
const vibesDB = {
    sad: {
        colors: { c1: '#3b82f6', c2: '#6366f1', c3: '#818cf8' }, // Blues/Indigo
        affirmation: "It is perfectly fine to pause. Let's find you some comfort.",
        movies: [
            { title: "Spirited Away", desc: "A beautifully animated escape to another world. Perfect for emotional Catharsis.", platforms: ["hbo", "amazon"] },
            { title: "Everything Everywhere All At Once", desc: "A chaotic, deeply emotional reminder that love matters most in a meaningless universe.", platforms: ["amazon", "apple"] },
            { title: "Paddington 2", desc: "Pure, distilled cinematic joy and comfort. It will make you cry happy tears.", platforms: ["hulu", "amazon"] },
            { title: "Inside Out", desc: "A literal hug for your feelings. Validates that sadness is a necessary emotion.", platforms: ["disney", "apple"] },
            { title: "Little Miss Sunshine", desc: "A heavily dysfunctional, yet immensely heartwarming chaotic road trip.", platforms: ["hulu"] },
            { title: "The Pursuit of Happyness", desc: "When you need a reminder that rock bottom isn't the end.", platforms: ["netflix", "amazon"] }
        ],
        music: [
            { title: "Frank Ocean - Blonde", desc: "The ultimate atmospheric, melancholic album to let your feelings wash over you.", platforms: ["spotify", "apple"] },
            { title: "Lofi Girl Radio", desc: "Endless chilled, non-intrusive beats to just exist to.", platforms: ["youtube", "spotify"] },
            { title: "Phoebe Bridgers - Punisher", desc: "For lying on the floor staring at the ceiling and feeling understood.", platforms: ["spotify", "apple"] },
            { title: "Bon Iver - For Emma, Forever Ago", desc: "Acoustic, cabin-in-the-woods melancholy that feels like winter.", platforms: ["spotify"] },
            { title: "Mac Miller - Circles", desc: "Gentle, reflective, beautifully composed neo-soul.", platforms: ["spotify", "apple"] },
            { title: "Sufjan Stevens - Carrie & Lowell", desc: "A heartbreakingly beautiful acoustic album about grief.", platforms: ["spotify"] }
        ],
        books: [
            { title: "The Midnight Library by Matt Haig", desc: "Explores the infinite possibilities of life. Essential reading when you're feeling down and regretful.", platforms: ["amazon", "goodreads"] },
            { title: "Heartstopper", desc: "A graphic novel that feels exactly like drinking a warm cup of hot cocoa.", platforms: ["amazon"] },
            { title: "Wild by Cheryl Strayed", desc: "A raw, powerful memoir about hiking out of immense grief and finding yourself.", platforms: ["amazon", "apple"] },
            { title: "The Little Prince", desc: "A nostalgic, comforting quick read that reminds you of what's important.", platforms: ["amazon"] },
            { title: "A Man Called Ove", desc: "A story of a grumpy man finding meaning and connection again.", platforms: ["amazon", "goodreads"] }
        ],
        activities: [
            { title: "The 'Everything' Shower", desc: "Put on a playlist, light a candle, and wash the day away entirely. Scrub everything.", platforms: ["offline"] },
            { title: "Journaling (Brain Dump)", desc: "Write out absolutely every negative thought, then literally throw the paper in the trash.", platforms: ["offline"] },
            { title: "Watch rainy window videos", desc: "Put on a 10-hour ASMR rain video on your TV or laptop. Let it soothe the room.", platforms: ["youtube"] },
            { title: "Order Comfort Food", desc: "Do not cook today. Order exactly what your inner child wants right now.", platforms: ["offline"] },
            { title: "Heavy Blanket & Floor", desc: "Gravity is comforting. Lie flat on the floor with a heavy blanket for 20 minutes.", platforms: ["offline"] }
        ]
    },
    angry: {
        colors: { c1: '#dc2626', c2: '#ea580c', c3: '#e11d48' }, // Reds/Oranges
        affirmation: "Channel the fury. Let it out safely.",
        movies: [
            { title: "Mad Max: Fury Road", desc: "Two hours of non-stop adrenaline, fire, and explosions. Visually matches your internal state.", platforms: ["hbo", "amazon"] },
            { title: "John Wick", desc: "Pure, stylish cathartic action and righteous revenge.", platforms: ["netflix", "amazon"] },
            { title: "Fight Club", desc: "Channel that anti-establishment rage into a psychological thriller.", platforms: ["hulu", "amazon"] },
            { title: "Whiplash", desc: "Intense, gripping, fast, and aggressive. A movie that feels like a panic attack.", platforms: ["netflix", "hulu"] },
            { title: "Kill Bill Vol. 1", desc: "The ultimate beautifully choreographed revenge fantasy.", platforms: ["amazon"] },
            { title: "Everything Everywhere All At Once", desc: "Chaos personified in cinema.", platforms: ["amazon"] }
        ],
        music: [
            { title: "Rage Against the Machine", desc: "The quintessential, aggressive anti-establishment album to scream along to.", platforms: ["spotify", "apple"] },
            { title: "DOOM (2016) Soundtrack", desc: "Mick Gordon's heavy metal masterpiece. Rip and tear.", platforms: ["spotify", "youtube"] },
            { title: "Slipknot - Iowa", desc: "Heavy metal therapy. Just pure, unadulterated loudness.", platforms: ["spotify", "apple"] },
            { title: "Paramore - Riot!", desc: "Pop-punk angst at its finest. Scream the lyrics.", platforms: ["spotify", "apple"] },
            { title: "Denzel Curry - TA13OO", desc: "Aggressive, high-energy, dark rap that goes incredibly hard.", platforms: ["spotify"] }
        ],
        books: [
            { title: "Vicious by V.E. Schwab", desc: "Supervillain origin stories that make you root for the bad guys to destroy things.", platforms: ["amazon", "goodreads"] },
            { title: "The Poppy War", desc: "Brutal, relentless, anger-fueled grimdark fantasy.", platforms: ["amazon"] },
            { title: "Rage by Stephen King", desc: "Psychological intensity and claustrophobic tension.", platforms: ["amazon"] },
            { title: "Iron Widow", desc: "Mecha sci-fi entirely powered by female rage.", platforms: ["amazon", "apple"] }
        ],
        activities: [
            { title: "15-Min HIIT Workout", desc: "Burn off that excess cortisol with a brutal, high-intensity home workout. Make your lungs burn.", platforms: ["youtube", "offline"] },
            { title: "Aggressive Deep Clean", desc: "Channel the anger into scrubbing the floors or kitchen. Spite-cleaning is highly effective.", platforms: ["offline"] },
            { title: "Punch a Pillow / Scream", desc: "Seriously. Muffle your face in a thick pillow and let out a full-volume scream.", platforms: ["offline"] },
            { title: "Play a Fast Shooter", desc: "Boot up DOOM, Apex Legends, or Call of Duty. Virtual destruction calms the mind.", platforms: ["offline"] }
        ]
    },
    happy: {
        colors: { c1: '#f59e0b', c2: '#10b981', c3: '#06b6d4' }, // Yellow, Green, Cyan
        affirmation: "You are glowing. Ride this incredible wave of energy.",
        movies: [
            { title: "Spider-Man: Into the Spider-Verse", desc: "Visually stunning, incredible soundtrack, and impossible not to smile at.", platforms: ["netflix", "amazon"] },
            { title: "Mamma Mia!", desc: "ABBA + Greece + chaos = Pure Joy.", platforms: ["amazon", "hulu"] },
            { title: "Ferris Bueller's Day Off", desc: "The absolute blueprint for a perfect, consequence-free day of fun.", platforms: ["hbo", "amazon"] },
            { title: "Crazy Rich Asians", desc: "Glamour, romance, beautiful scenery and absolute fun.", platforms: ["hbo"] },
            { title: "Shrek 2", desc: "An undeniable cinematic masterpiece of comedy and music.", platforms: ["hulu", "amazon"] }
        ],
        music: [
            { title: "Charli XCX - Brat", desc: "The ultimate hyper-pop euphoric club record. Turn it all the way up.", platforms: ["spotify", "apple"] },
            { title: "Dua Lipa - Future Nostalgia", desc: "Flawless, upbeat retro-pop perfection.", platforms: ["spotify", "apple"] },
            { title: "Kaytranada - BUBBA", desc: "Incredible, irresistible groove to dance in your room to.", platforms: ["spotify", "youtube"] },
            { title: "Harry Styles - Harry's House", desc: "Sunny, upbeat, windows-down summer vibes.", platforms: ["spotify", "apple"] },
            { title: "ABBA Gold", desc: "It is scientifically impossible to be sad while listening to Dancing Queen.", platforms: ["spotify", "youtube"] }
        ],
        books: [
            { title: "The House in the Cerulean Sea", desc: "A literal warm hug in book form about found family and accepting oddities.", platforms: ["amazon", "goodreads"] },
            { title: "Red, White & Royal Blue", desc: "A fun, incredibly lighthearted and entertaining rom-com.", platforms: ["amazon"] },
            { title: "Good Omens", desc: "A hilarious, witty journey of an angel and a demon trying to stop the apocalypse.", platforms: ["amazon", "apple"] },
            { title: "Hitchhiker's Guide to the Galaxy", desc: "Absurdist, legendary sci-fi comedy that will make you laugh out loud.", platforms: ["amazon"] }
        ],
        activities: [
            { title: "Start a spontaneous project", desc: "Use this high energy! Draw, paint, write a blog, code something silly. Just create.", platforms: ["offline"] },
            { title: "Call a friend", desc: "Don't text. Call your favorite person and just share the good vibes and chat.", platforms: ["offline"] },
            { title: "Dance in your room", desc: "Put on your favorite upbeat playlist and act like you're performing at a stadium.", platforms: ["spotify", "offline"] },
            { title: "Plan a future trip", desc: "Start a Pinterest board or Google Doc for a dream vacation. Give yourself something to look forward to.", platforms: ["offline"] }
        ]
    },
    tired: {
        colors: { c1: '#4c1d95', c2: '#312e81', c3: '#701a75' }, // Deep Purples
        affirmation: "Rest is not a reward. It is a biological requirement. Unplug.",
        movies: [
            { title: "Planet Earth II", desc: "David Attenborough's soothing voice and stunning nature visuals to lull you into relaxation.", platforms: ["hbo", "amazon"] },
            { title: "My Neighbor Totoro", desc: "Zero stakes, beautiful animation, pure comfort. Nothing bad happens.", platforms: ["hbo"] },
            { title: "Before Sunrise", desc: "Just two people walking around a beautiful city and talking. Very calming.", platforms: ["amazon"] },
            { title: "A Chef's Table", desc: "Beautifully shot, slow-paced food cinematography.", platforms: ["netflix"] },
            { title: "Ponyo", desc: "Soothing watercolor backgrounds and a simple, sweet story.", platforms: ["hbo"] }
        ],
        music: [
            { title: "Brian Eno - Music for Airports", desc: "The pioneering ambient album actually designed to induce calm and lower heart rates.", platforms: ["spotify", "apple"] },
            { title: "Minecraft Volume Alpha", desc: "C418's incredibly nostalgic, gentle, and quiet synths.", platforms: ["spotify", "youtube"] },
            { title: "Sigur Rós - Ágætis byrjun", desc: "Ethereal, slow, snowy soundscapes from Iceland.", platforms: ["spotify", "apple"] },
            { title: "Binaural Beats (Theta Waves)", desc: "Audio clinically proven to relax the brain and prep for sleep.", platforms: ["spotify", "youtube"] },
            { title: "Tchaikovsky - Swan Lake", desc: "Slow, classical downtime.", platforms: ["spotify"] }
        ],
        books: [
            { title: "Piranesi by Susanna Clarke", desc: "A dreamlike, highly atmospheric book that doesn't demand too much brainpower.", platforms: ["amazon", "goodreads"] },
            { title: "The Alchemist", desc: "A simple, timeless philosophical fable.", platforms: ["amazon", "apple"] },
            { title: "Convenience Store Woman", desc: "A very short, quirky, easy read about a simple life.", platforms: ["amazon"] },
            { title: "Any Stephen Fry Audiobook", desc: "Just close your eyes and let someone with a soothing voice read a story to you.", platforms: ["amazon", "spotify"] }
        ],
        activities: [
            { title: "Yoga Nidra (NSDR)", desc: "Non-Sleep Deep Rest. Put on a 20-minute guided YouTube video, lie on the floor, and don't move.", platforms: ["youtube", "spotify"] },
            { title: "Horizontal Dim Time", desc: "Turn off all overhead lights. Keep only one warm lamp on. Lie horizontally on the couch.", platforms: ["offline"] },
            { title: "Warm Chamomile Tea", desc: "Drink something warm without caffeine. It signals to your nervous system that it's time to downshift.", platforms: ["offline"] },
            { title: "No-Phone Bedtime", desc: "Put your phone in another room to charge, and just go to sleep 45 minutes early.", platforms: ["offline"] }
        ]
    },
    stressed: {
        colors: { c1: '#0f766e', c2: '#047857', c3: '#0369a1' }, // Teals and Greens
        affirmation: "One step at a time. The world will not end today.",
        movies: [
            { title: "The Great British Baking Show", desc: "The lowest stakes television in existence. Everyone is nice and they bake cakes in a tent.", platforms: ["netflix"] },
            { title: "Chef", desc: "A completely feel-good, stress-free movie about a guy making cuban sandwiches.", platforms: ["hulu", "amazon"] },
            { title: "Kiki's Delivery Service", desc: "A gentle animated story that literally has a deep message about dealing with burnout.", platforms: ["hbo"] },
            { title: "Legally Blonde", desc: "Optimistic, empowering, and completely fun distraction.", platforms: ["amazon"] },
            { title: "Fantastic Beasts", desc: "Pure magical escapism to get your mind out of the real world.", platforms: ["hbo", "amazon"] }
        ],
        music: [
            { title: "Khruangbin - The Universe Smiles Upon You", desc: "Incredibly groovy, instrumental Thai-funk surf-rock that forces your shoulders to drop.", platforms: ["spotify", "youtube"] },
            { title: "Nujabes - Modal Soul", desc: "Jazzy, uplifting, incredibly smooth hip-hop instrumentals.", platforms: ["spotify", "apple"] },
            { title: "Kacey Musgraves - Golden Hour", desc: "Peaceful, sun-drenched, stress-free country pop.", platforms: ["spotify", "apple"] },
            { title: "Studio Ghibli Jazz Covers", desc: "Puts you instantly into a cozy coffee shop mindset.", platforms: ["youtube", "spotify"] },
            { title: "Enya - Watermark", desc: "Let the calming new-age vocals wash over your anxiety.", platforms: ["spotify"] }
        ],
        books: [
            { title: "The Boy, the Mole, the Fox and the Horse", desc: "Simple illustrations and profound, gentle wisdom to immediately calm an anxious mind.", platforms: ["amazon", "goodreads"] },
            { title: "Hyperbole and a Half", desc: "Laugh out loud funny recounting of life's daily struggles.", platforms: ["amazon"] },
            { title: "A Psalm for the Wild-Built", desc: "Hopepunk sci-fi where a monk and a robot drink tea and talk about life.", platforms: ["amazon"] },
            { title: "A Familiar Favorite", desc: "Re-read a book you already know the ending to. Predictability violently lowers anxiety.", platforms: ["offline"] }
        ],
        activities: [
            { title: "5-4-3-2-1 Grounding", desc: "Name 5 things you see, 4 you feel, 3 you hear, 2 smell, 1 taste. Forces your brain back to the present.", platforms: ["offline"] },
            { title: "Complete Brain Dump", desc: "Write down literally every single task spinning in your head onto paper so you can stop trying to remember them.", platforms: ["offline"] },
            { title: "Box Breathing", desc: "Inhale for 4 seconds, hold for 4, exhale for 4, hold for 4. Repeat 10 times to biological halt panic.", platforms: ["offline"] },
            { title: "Silent Neighborhood Walk", desc: "No music. No podcasts. Just walk outside for 15 minutes and look at trees.", platforms: ["offline"] }
        ]
    },
    motivated: {
        colors: { c1: '#e11d48', c2: '#ea580c', c3: '#db2777' }, // Red, Orange, Hot Pink
        affirmation: "You are locked in. Time to execute and build.",
        movies: [
            { title: "The Social Network", desc: "Trent Reznor's pulsing score + fast-paced dialogue = instant urge to go build an empire.", platforms: ["hulu", "amazon"] },
            { title: "Moneyball", desc: "Changing the game through analytics, grit, and going against the grain.", platforms: ["hulu", "amazon"] },
            { title: "Rocky", desc: "The ultimate underdog training montage to get you off the couch.", platforms: ["hbo", "amazon"] },
            { title: "Steve Jobs", desc: "Intense back-stage drama, vision, and the cost of greatness.", platforms: ["hulu", "amazon"] },
            { title: "Limitless", desc: "A fun thriller that makes you want to unlock 100% of your brain's potential.", platforms: ["amazon"] }
        ],
        music: [
            { title: "Kanye West - Yeezus", desc: "Abrasive, insanely confident, god-complex energy. Perfect for typing at 120WPM.", platforms: ["spotify", "apple"] },
            { title: "Daft Punk - Alive 2007", desc: "The greatest, highest-energy live electronic album ever recorded.", platforms: ["spotify", "apple"] },
            { title: "Hans Zimmer - Interstellar OST", desc: "For when whatever you are working on needs to feel like an epic, world-saving mission.", platforms: ["spotify", "youtube"] },
            { title: "Run The Jewels - RTJ4", desc: "In-your-face beats and aggressive, hyped up rhymes.", platforms: ["spotify", "apple"] },
            { title: "Bicep - Isles", desc: "Pulsing, driving, forward-moving electronic beats for deep focus.", platforms: ["spotify"] }
        ],
        books: [
            { title: "Atomic Habits by James Clear", desc: "The ultimate manual for turning this temporary motivation into long-term systematic progress.", platforms: ["amazon", "goodreads"] },
            { title: "Deep Work by Cal Newport", desc: "How to focus in a distracted world and actually get hard things done.", platforms: ["amazon"] },
            { title: "Shoe Dog by Phil Knight", desc: "The gritty, incredible true story of creating Nike from nothing.", platforms: ["amazon", "goodreads"] },
            { title: "Can't Hurt Me by David Goggins", desc: "Raw mental toughness. Read this when you think you are tired.", platforms: ["amazon", "apple"] }
        ],
        activities: [
            { title: "Eat the Frog", desc: "Identify the absolute hardest, most dreadful task on your to-do list, and do it right now while you have the energy.", platforms: ["offline"] },
            { title: "Timeblock your Calendar", desc: "Take 15 minutes to meticulously plan out the rest of your week by the hour. Set yourself up to win.", platforms: ["offline"] },
            { title: "Zero Inbox", desc: "Attack your email. Delete, archive, and respond until it hits zero. Ultimate satisfaction.", platforms: ["offline"] },
            { title: "Update your Resume", desc: "Take this confidence and document your wins. Future-proof your career right now.", platforms: ["offline"] }
        ]
    }
};

// --- STATE MANAGEMENT ---
let state = {
    mood: null,
    category: null,
    currentPool: []
};

// --- DOM ELEMENTS ---
const root = document.documentElement;
const authModal = document.getElementById('auth-modal');
const detailsModal = document.getElementById('details-modal');

// Sections
const sectMood = document.getElementById('step-mood');
const sectCategory = document.getElementById('step-category');
const sectRecs = document.getElementById('step-recs');

// Rec Elements
const recsContainer = document.getElementById('recs-container');
const shuffleBtn = document.getElementById('shuffle-btn');

// Details Elements
const dBadge = document.getElementById('details-badge');
const dTitle = document.getElementById('details-title');
const dDesc = document.getElementById('details-desc');
const dPlatforms = document.getElementById('details-platforms');

// Platform icons map
const platformIcons = {
    netflix: '<i class="fa-brands fa-netflix"></i> Netflix',
    spotify: '<i class="fa-brands fa-spotify"></i> Spotify',
    amazon: '<i class="fa-brands fa-amazon"></i> Amazon',
    apple: '<i class="fa-brands fa-apple"></i> Apple',
    youtube: '<i class="fa-brands fa-youtube"></i> YouTube',
    hbo: '<strong>HBO</strong> Max',
    hulu: '<strong>hulu</strong>',
    disney: '<strong>Disney+</strong>',
    goodreads: '<i class="fa-brands fa-goodreads"></i> Goodreads',
    offline: '<i class="fa-solid fa-house"></i> Real Life'
};


// --- INITIALIZATION & EVENTS ---
document.addEventListener('DOMContentLoaded', () => {

    // Login Modals
    document.getElementById('open-login-btn').addEventListener('click', () => authModal.classList.remove('hidden'));
    document.getElementById('signup-btn').addEventListener('click', () => authModal.classList.remove('hidden'));

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            authModal.classList.add('hidden');
            detailsModal.classList.add('hidden');
        });
    });

    // Close modals on overlay click
    [authModal, detailsModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.add('hidden');
        });
    });

    // Mood Selection
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const mood = btn.getAttribute('data-mood');
            pickMood(mood);
        });
    });

    // Category Selection
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.getAttribute('data-cat');
            pickCategory(cat);
        });
    });

    // Shuffle Button
    shuffleBtn.addEventListener('click', renderRecommendations);
});

// --- LOGIC ---
function pickMood(mood) {
    state.mood = mood;
    const colors = vibesDB[mood].colors;

    // Inject CSS variables to change the whole aesthetic
    root.style.setProperty('--theme-1', colors.c1);
    root.style.setProperty('--theme-2', colors.c2);
    root.style.setProperty('--theme-3', colors.c3);

    document.getElementById('display-locked-mood').textContent = mood.toUpperCase();

    switchView(sectMood, sectCategory);
}

function pickCategory(category) {
    state.category = category;
    const data = vibesDB[state.mood];

    document.getElementById('rec-header-title').textContent = category.charAt(0).toUpperCase() + category.slice(1) + " Picks";
    document.getElementById('rec-affirmation').textContent = `"${data.affirmation}"`;

    // Clone the pool so we can randomly pick from it
    state.currentPool = [...data[category]];

    renderRecommendations();
    switchView(sectCategory, sectRecs);
}

function renderRecommendations() {
    recsContainer.innerHTML = ''; // Clear board

    // Shuffle the array simply
    let pool = state.currentPool.sort(() => 0.5 - Math.random());

    // Take up to 4 items to display
    let picks = pool.slice(0, 4);

    picks.forEach((item, index) => {
        const isFeatured = index === 0; // Make the first random pick "featured"

        const card = document.createElement('div');
        card.className = `rec-card ${isFeatured ? 'featured' : ''}`;

        let html = ``;
        if (isFeatured) {
            html += `<span class="rec-badge"><i class="fa-solid fa-star"></i> Top Pick</span>`;
        }

        html += `
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="click-hint">Click for info <i class="fa-solid fa-arrow-right"></i></div>
        `;

        card.innerHTML = html;

        // Add click event for Details Modal
        card.addEventListener('click', () => openDetails(item, state.category));

        recsContainer.appendChild(card);
    });

    // Add a spin animation to the shuffle icon
    const icon = shuffleBtn.querySelector('i');
    icon.style.transform = 'rotate(360deg)';
    icon.style.transition = 'transform 0.5s ease';
    setTimeout(() => { icon.style.transform = 'rotate(0deg)'; icon.style.transition = 'none'; }, 500);
}

function openDetails(itemData, category) {
    dBadge.textContent = category.toUpperCase();
    dTitle.textContent = itemData.title;
    dDesc.textContent = itemData.desc;

    // Render platforms
    dPlatforms.innerHTML = '';
    if (itemData.platforms) {
        itemData.platforms.forEach(plat => {
            const span = document.createElement('span');
            span.className = `platform-pill ${plat}`;
            span.innerHTML = platformIcons[plat] || plat;
            dPlatforms.appendChild(span);
        });
    }

    detailsModal.classList.remove('hidden');
}


// --- UTILS ---
function switchView(hideEl, showEl) {
    hideEl.classList.add('hidden');
    hideEl.classList.remove('active');

    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showEl.classList.remove('hidden');
        showEl.classList.add('active');
    }, 50);
}

function goBack(fromId, toId) {
    switchView(document.getElementById(fromId), document.getElementById(toId));
}

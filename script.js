document.addEventListener('DOMContentLoaded', () => {
    // ---- DOM Elements ----
    const uploadContainer = document.getElementById('uploadContainer');
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const removeImageBtn = document.getElementById('removeImage');
    
    const moodChips = document.querySelectorAll('.chip');
    const categorySelector = document.getElementById('categorySelector');
    const lengthSlider = document.getElementById('lengthSlider');
    const generateBtn = document.getElementById('generateBtn');
    
    const outputSection = document.getElementById('outputSection');
    const captionCards = document.getElementById('captionCards');
    
    // Theme elements
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    // ---- State ----
    let selectedMood = 'Happy'; // default
    let selectedImage = null;

    // ---- Event Listeners ----
    
    // Theme Toggle Initialization & Event
    const currentTheme = localStorage.getItem('theme') || 'dark';
    if (currentTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.className = 'fa-solid fa-moon';
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('theme', 'light');
        }
    });


    // Image Upload Handling
    uploadContainer.addEventListener('click', () => {
        if (!selectedImage) imageInput.click();
    });

    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.src = e.target.result;
                imagePreview.classList.remove('hidden');
                removeImageBtn.classList.remove('hidden');
                uploadPlaceholder.classList.add('hidden');
                selectedImage = file;
            };
            reader.readAsDataURL(file);
        }
    });

    removeImageBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedImage = null;
        imageInput.value = '';
        imagePreview.src = '';
        imagePreview.classList.add('hidden');
        removeImageBtn.classList.add('hidden');
        uploadPlaceholder.classList.remove('hidden');
    });

    // Mood Selection
    moodChips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Remove active class from all
            moodChips.forEach(c => c.classList.remove('active'));
            // Add to clicked
            chip.classList.add('active');
            selectedMood = chip.getAttribute('data-value');
        });
    });

    // Generate Captions
    generateBtn.addEventListener('click', () => {
        generateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
        generateBtn.disabled = true;
        
        const category = categorySelector.value;
        const lengthLevel = lengthSlider.value; // 1 (Short), 2 (Medium), 3 (Long/Story)
        
        // Simulate API/AI Processing time
        setTimeout(() => {
            generateContent(selectedMood, category, lengthLevel);
            generateBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Generate AI Captions';
            generateBtn.disabled = false;
        }, 800);
    });

    // ---- AI Database Simulation ----
    const captionsDB = {
        Happy: {
            Selfie: [
                ["Sunshine mixed with a little hurricane.", "Just me, choosing joy today.", "Smiles are always in season."],
                ["Woke up today and chose to be the reason someone smiles. Life is beautiful when you let it be.", "Found my light, and I'm not letting it go. Everything just feels right.", "They say a smile is the best makeup any girl can wear, so I'm fully dressed today!"],
                ["There are moments in life that make you realize how beautiful it all is. Today is one of those days, and this selfie is just proof that real happiness glows from the inside out."]
            ],
            Friends: [
                ["Good times + Crazy friends = Amazing memories.", "Squad goals and happy souls.", "With the ones who make my smile brighter."],
                ["Surround yourself with people who feel like sunshine. These are my people.", "We didn't realize we were making memories, we just knew we were having fun.", "No matter where life takes us, nights like these remind me how lucky I am to have you guys."],
                ["Some people arrive and make such a beautiful impact on your life, you can barely remember what life was like without them. Cheers to endless laughter, inside jokes, and a bond that only gets stronger with time."]
            ],
            Travel: [
                ["Catching flights and feelings.", "Out of Office.", "Collect moments, not things."],
                ["Lost in the right direction. Every new place brings a new reason to smile.", "The world is too big to stay in one place, and life is too short not to explore it.", "Exploring new horizons and finding joy in every corner of the earth. Travel does the heart good."],
                ["There is something incredibly freeing about stepping into a place where nobody knows your name. Every street is a new adventure, every sunrise a new canvas. I'm taking it all in and living my best life chapter yet."]
            ],
            Food: [
                ["Good food, good mood.", "Calories don't count on weekends.", "Eating my way to happiness."],
                ["First we eat, then we do everything else. This plate is pure joy.", "If we aren't supposed to have midnight snacks, why is there a light in the fridge?", "Happiness is knowing there's dessert waiting for you after this meal."],
                ["They say you are what you eat, which means I am an absolutely delightful, rich, and incredibly sweet masterpiece. Seriously though, taking the time to enjoy a meal like this is the ultimate act of self-care."]
            ],
            Fitness: [
                ["Hustle for that muscle.", "Sweat, smile, and repeat.", "Feeling strong today."],
                ["Endorphins make you happy. Happy people just don't shoot their husbands.", "Sore today, strong tomorrow. Celebrating small victories every day.", "Pushing my limits and loving the process. The only bad workout is the one that didn't happen."],
                ["Fitness isn't just about the physical changes; it's about the mental shift. Waking up, pushing through the resistance, and proving to myself that I can do hard things. Today's session was a pure serotonin boost."]
            ],
            OOTD: [
                ["Life is a party, dress like it.", "Too glam to give a damn.", "Outfit check: 100% happy."],
                ["When you feel good in what you're wearing, you can conquer the world.", "Dress how you want to be addressed. Today, I'm feeling bright and bold.", "Sometimes all you need is a cute outfit and a positive attitude to change your whole day."],
                ["Fashion is just another way to express the joy inside of you. When my outfit matches my mood, everything just aligns perfectly. Taking on the day one stylish step at a time!"]
            ]
        },
        Savage: {
            Selfie: [
                ["I'm the prize.", "Not your speed.", "Unapologetically me."],
                ["I do a thing called 'what I want'. You should try it.", "Make them stop and stare. I am the view.", "My vibe right now is just living life and minding my business. You?"],
                ["They said I couldn't, so I did. And honestly, I looked amazing doing it. Keep watching the throne, because I'm not stepping down anytime soon."]
            ],
            Friends: [
                ["You can't sit with us.", "We are the trend.", "Quality over quantity."],
                ["We're the reason they're talking. Let them talk.", "We don't compete, we dominate. Know the difference.", "Throwing shade like it's sunny. My circle is small because I'm into quality, not quantity."],
                ["People will stare. We just make it worth their while. Mess with one of us, you mess with all of us. But honestly, we're too busy winning to notice the hate."]
            ],
            Travel: [
                ["Catch flights, not feelings.", "You're still there, I'm over here.", "Outgrowing spaces."],
                ["Living rent-free in your mind and exploring the world simultaneously.", "My Passport has more stamps than you have excuses.", "While you were watching my stories, I was out making them."],
                ["I don't need a vacation, my life is a vacation. Elevating my surroundings and leaving the negativity in a different time zone. Bon voyage to the haters."]
            ],
            Food: [
                ["Carbs over drama.", "Fries over guys.", "Better than your ex."],
                ["I only like my food spicy and my tea piping hot.", "My standards are as high as my grocery bill.", "I'd share, but frankly, you don't deserve it."],
                ["Imagine preferring pointless drama when you could be eating this instead. My taste in food is just like my taste in people: expensive, rare, and absolutely elite."]
            ],
            Fitness: [
                ["Beast mode: ON.", "Your workout is my warmup.", "Savage, not average."],
                ["I use the negativity as pre-workout. Look at me now.", "Train like you've got a point to prove. And I do.", "Excuses don't burn calories. Shut up and squat."],
                ["They want to see you do good, but never better than them. Well, I just did both. Raising the bar literally and figuratively while they're still sleeping."]
            ],
            OOTD: [
                ["I am the aesthetic.", "Serving looks, not tea.", "Stay in your lane."],
                ["I dress to stare at my reflection as I walk by store windows.", "My outfit is cheaper than your therapy, but does a better job.", "You couldn't handle me even if I came with instructions."],
                ["Confidence is silent, insecurities are loud. My outfit might be loud, but that's just because my confidence is carrying it. Take notes, but remember you can't replicate the source."]
            ],
        },
        Funny: {
            Selfie: [
                ["I need a six month holiday, twice a year.", "I woke up like this. Just kidding, it took an hour.", "Professional overthinker."],
                ["They say don't try this at home. So I went to my friend's house.", "I'm not lazy, I'm just on energy-saving mode.", "My bed is a magical place where I suddenly remember everything I forgot to do."],
                ["I am currently experiencing life at a rate of several WTFs per hour. If anyone has the manual on how to adult properly, please DM it to me. Thanks in advance."]
            ],
            Friends: [
                ["We will be the old ladies causing trouble in the nursing home.", "Friends who slay together, stay together.", "I love you because we hate the same stuff."],
                ["We go together like drunk and disorderly.", "I'd take a bullet for you. Not in the head, but like in the foot or something.", "You're the 'she' to my 'nanigans'."],
                ["A good friend will help you move. But a best friend will help you move a dead body. Don't worry, we're just moving furniture today, but it's good to know where we stand."]
            ],
            Travel: [
                ["Jet lag is my favorite accessory.", "Running on caffeine and airport WiFi.", "Vacation calories are a myth."],
                ["I thought I wanted a career. Turns out I just wanted paychecks to buy plane tickets.", "I've got a bad case of wanderlust and an empty bank account.", "Can we just skip to the part where I travel the world?"],
                ["Currently accepting donations for my 'I need a vacation' fund. Please note that my definition of 'roughing it' means slow room service. Thank you for your support."]
            ],
            Food: [
                ["I followed my heart, and it led me to the fridge.", "Ways to my heart: 1. Buy me food 2. Make me food 3. Be food.", "Hangry is a real emotion."],
                ["I have a diet plan. It's called 'I'll start tomorrow'.", "My head says gym but my heart says tacos.", "Everything is fine. As long as there is pizza."],
                ["I'm on a seafood diet. I see food, and I eat it. Honestly, my love language is someone handing me a plate of fries without making me ask for them."]
            ],
            Fitness: [
                ["I lift... the pizza to my mouth.", "Gym hair, don't care.", "Does running late count as cardio?"],
                ["I'm just doing this so I can eat more pasta later.", "My favorite machine at the gym is the vending machine.", "Sweating like a sinner in church over here."],
                ["I was going to give up on my workout, but then I remembered who is watching (me, in the mirror, judging myself harshly). At least I burned 100 calories just getting angry at my alarm clock."]
            ],
            OOTD: [
                ["Sweatpants are all that fits me right now.", "I'm wearing clothes today, impressive I know.", "Fashion fading, style is eternal. But wrinkles are inevitable."],
                ["I'm not a shopaholic, I'm helping the economy.", "My favorite color is 'goes with everything'.", "I dress like I'm about to see my ex, even just to go to the grocery store."],
                ["Trying to look like a Pinterest board, but feeling more like a 'Nailed It!' meme. At least the shoes are cute, even if I can't feel my toes anymore."]
            ],
        },
        Deep: {
            Selfie: [
                ["Eyes tell stories words can't.", "Still water runs deep.", "Becoming my own sanctuary."],
                ["We are all broken, that's how the light gets in.", "Sometimes the quietest people have the loudest minds.", "You are the universe expressing itself as a human for a little while."],
                ["In the process of unlearning everything I was taught to be, I finally discovered who I actually am. The journey inward is the most terrifying and rewarding adventure of all."]
            ],
            Friends: [
                ["Soul ties.", "We understood each other without words.", "Rare connections."],
                ["True friendship isn't about being inseparable, it's being separated and nothing changes.", "Some souls just understand each other upon meeting.", "We are all walking each other home."],
                ["It's beautiful how you can find a piece of yourself in someone else. The serendipity of the universe bringing two paths together at exactly the right moment to create something permanent."]
            ],
            Travel: [
                ["Not all who wander are lost.", "Wherever you go, go with all your heart.", "Finding peace in the unknown."],
                ["We travel not to escape life, but for life not to escape us.", "The distances we travel outward mirror the distances we travel inward.", "Every new place leaves a mark on the soul."],
                ["To step into a foreign land is to step into a new version of yourself. You leave pieces of who you were in every city, but you take the wisdom of the world with you forever."]
            ],
            Food: [
                ["Nourish the soul.", "Mindful moments.", "Gratitude in every bite."],
                ["Cooking is love made visible.", "The energy you cook with transfers to the food. Eat with joy.", "Food is symbolic of love when words are inadequate."],
                ["There is a profound connection between the earth that grows our food and the bodies that consume it. Taking a moment to appreciate the journey of these ingredients is the true essence of nourishment."]
            ],
            Fitness: [
                ["Discipline is self-love.", "The body achieves what the mind believes.", "Strength comes from overcoming."],
                ["Physical strength is just a manifestation of mental fortitude.", "We break down limits to realize they were only illusions.", "Pain is the body discarding weakness."],
                ["Every drop of sweat is a testament to the fact that you decided not to give up on yourself today. The iron doesn't lie, it just reflects the truth of your commitment and quiet resilience."]
            ],
            OOTD: [
                ["Style is a reflection of attitude.", "Wearing my armor.", "Simplicity is the ultimate sophistication."],
                ["What you wear is how you present yourself to the world, especially today, when human contacts are so quick.", "Clothes mean nothing until someone lives in them.", "True elegance is a state of mind."],
                ["We carefully curate our outer layers to protect the fragile truth within. But sometimes, what we choose to wear is the most honest declaration of who we are at our core."]
            ],
        },
        Aesthetic: {
            Selfie: [
                ["Soft hours.", "Golden hour glow.", "Ethereal."],
                ["Chasing the light. Living for the details.", "Vintage heart, modern mind. Romanticizing my life.", "Lost in the aesthetic of a quiet afternoon."],
                ["Capturing the fleeting moments before they blur into memories. There is a delicate beauty in just existing, quietly, beautifully, without needing to explain yourself to the world."]
            ],
            Friends: [
                ["Main character energy.", "The aesthetic is us.", "Cinematic moments."],
                ["Making memories in analog.", "Like a scene from an indie movie.", "Polaroid memories and late-night drives."],
                ["Curating our own beautiful little world, away from the noise. Moments like these feel incredibly nostalgic, even while they are happening. Just pure, unadulterated aesthetic bliss."]
            ],
            Travel: [
                ["Postcard perfect.", "Art in motion.", "Wanderlust and city dust."],
                ["Every street looks like a painting.", "Collecting sunsets and quiet moments in beautiful cities.", "Coffee shop corners and cobblestone streets."],
                ["There is poetry in the way the light hits European architecture at 4 PM. Completely lost in the romance of traveling slow and appreciating the exquisite details of foreign places."]
            ],
            Food: [
                ["Café core.", "Plated poetry.", "Matcha mornings."],
                ["Romanticizing my mundane routines, starting with breakfast.", "Art you can eat. The colors are divine.", "Slow mornings and perfectly poured lattes."],
                ["The intersection of culinary art and simple living. Carefully styled, mindfully consumed. Because even a simple meal should be visually beautiful and aesthetically pleasing."]
            ],
            Fitness: [
                ["Pilates princess.", "Mindful movement.", "Flow state."],
                ["Matching sets and matcha lattes.", "Finding balance, physically and aesthetically.", "Sweat, but make it look like art."],
                ["The studio light, the perfectly matched set, the slow, intentional movements. Fitness is not just about the grind; it's an aesthetic ritual that celebrates the form and function of the body."]
            ],
            OOTD: [
                ["Minimalist.", "Neutral tones.", "Effortless chic."],
                ["Less is more. Curated wardrobe staples.", "Details matter. Texture over color.", "An outfit that feels like a mood board brought to life."],
                ["Building a wardrobe based on intentionality and silhouette. When the fabric drapes perfectly and the tones blend seamlessly, the outfit transcends clothing and becomes a visual expression of calm."]
            ],
        },
        Sad: {
            Selfie: [
                ["Heavy heart.", "Tired eyes.", "Fading."],
                ["Trying to find the light when it feels so dark.", "Sometimes the smile is just to hide the pain.", "Not every day is a good day, and that's okay."],
                ["There is a profound exhaustion that comes from pretending everything is fine when your world feels like it's quietly falling apart. Today is just about surviving."]
            ],
            Friends: [
                ["Missing you.", "Empty chairs.", "Echoes."],
                ["It hurts the most when the person who made you feel special yesterday makes you feel unwanted today.", "Some chapters end without closure.", "Nostalgia is a beautiful liar."],
                ["Looking at old pictures and realizing that the people in them are just strangers with memories now. It's wild how someone can go from being your everything to just someone you used to know."]
            ],
            Travel: [
                ["Running away.", "Lost.", "Searching."],
                ["No matter how far you travel, you can't outrun your own mind.", "Beautiful places, lonely heart.", "Wandering in hopes of leaving the pain behind."],
                ["Standing in one of the most beautiful places on earth, completely surrounded by crowds, yet feeling entirely invisible and utterly isolated from everything."]
            ],
            Food: [
                ["Comfort eating.", "Flavorless.", "Eating my feelings."],
                ["When food is the only comfort you have left.", "Even my favorite meal doesn't taste the same without you.", "Midnight snacks and overthinking."],
                ["They say food is meant to nourish, but tonight it's just a distraction from the quiet of an empty room. Pouring everything into a bowl because my heart feels entirely empty."]
            ],
            Fitness: [
                ["Sweating out the sadness.", "Heavy weights, heavier heart.", "Therapy."],
                ["Using the physical pain to silence the emotional one.", "The gym is the only place the voices stop.", "Pushing through the tears."],
                ["They say exercise releases endorphins, but sometimes you just end up crying on the treadmill. Let the sweat mimic the tears that I've been holding back all day."]
            ],
            OOTD: [
                ["Wearing black to match my mood.", "Hiding.", "Comfort over everything."],
                ["Dressed up with nowhere to go, and nobody to see.", "Baggy clothes to hide how small I feel today.", "Sometimes your outfit is the only thing you can keep together."],
                ["Putting on a carefully put-together outfit just to feel some semblance of control when everything else structurally feels like it's unraveling thread by thread."]
            ],
        }
    };

    // Fallback if combination doesn't exist
    const defaultCaptions = [
        "Just living my best life.",
        "Vibes are immaculate.",
        "A picture is worth a thousand words."
    ];

    // Hashtag generators based on category and mood
    const baseHashtags = {
        Selfie: ["#selfie", "#me", "#portrait", "#face", "#selflove"],
        Friends: ["#squad", "#friends", "#friendship", "#besties", "#goodtimes"],
        Travel: ["#wanderlust", "#travel", "#explore", "#adventure", "#vacation"],
        Food: ["#foodie", "#delicious", "#instafood", "#yummy", "#foodporn"],
        Fitness: ["#fitness", "#gym", "#workout", "#motivation", "#fitfam"],
        OOTD: ["#ootd", "#fashion", "#style", "#outfit", "#lookbook"]
    };

    const moodHashtags = {
        Happy: ["#happy", "#smile", "#joy", "#goodvibes", "#blessed"],
        Savage: ["#savage", "#boss", "#unbothered", "#baddietingz", "#slay"],
        Funny: ["#lol", "#funny", "#hilarious", "#mood", "#joke"],
        Deep: ["#deep", "#thoughts", "#mindset", "#poetry", "#reflection"],
        Aesthetic: ["#aesthetic", "#vibes", "#soft", "#vsco", "#art"],
        Sad: ["#feels", "#mood", "#sad", "#tired", "#lonely"]
    };

    function generateContent(mood, category, lengthLevel) {
        // Clear previous output
        captionCards.innerHTML = '';
        
        let availableCaptions = [];
        
        try {
            // lengthLevel is 1 (short), 2 (medium) or 3 (long). Array indices are 0, 1, 2.
            const index = lengthLevel - 1;
            availableCaptions = captionsDB[mood][category][index];
            
            if (!availableCaptions || availableCaptions.length === 0) {
                availableCaptions = defaultCaptions;
            }
        } catch(e) {
            console.warn("Could not find matching captions for: ", mood, category);
            availableCaptions = defaultCaptions;
        }

        // Generate 3 unique options by shuffling
        const shuffled = [...availableCaptions].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 3);
        
        // Ensure we always have 3 options (if logic failed or not enough array items)
        while(selected.length < 3) {
            selected.push(defaultCaptions[Math.floor(Math.random() * defaultCaptions.length)]);
        }

        // Build UI
        selected.forEach((captionText, index) => {
            // Gen hashtags
            const tags = generateHashtags(category, mood);
            
            const card = document.createElement('div');
            card.className = 'card';
            
            const textContent = `<span class="caption-text" id="cap-${index}">${captionText}</span>`;
            const hashContent = `<div class="hashtags" id="hash-${index}">${tags.join(' ')}</div>`;
            const copyBtn = `<button class="copy-btn" onclick="copyCaption('cap-${index}', 'hash-${index}', this)" title="Copy to clipboard"><i class="fa-regular fa-copy"></i></button>`;
            
            card.innerHTML = `
                <div class="card-content">
                    ${textContent}
                    ${hashContent}
                </div>
                ${copyBtn}
            `;
            
            captionCards.appendChild(card);
        });

        // Show Output Section smoothly
        outputSection.classList.remove('hidden');
        // Scroll to output
        setTimeout(() => {
            outputSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }

    function generateHashtags(category, mood) {
        const catH = baseHashtags[category] || ["#instagood"];
        const moodH = moodHashtags[mood] || ["#mood"];
        
        // Mix and shuffle
        let mixed = [...catH, ...moodH];
        mixed = mixed.sort(() => 0.5 - Math.random());
        
        // Take 4-6 random tags
        const numTags = Math.floor(Math.random() * 3) + 4; 
        return mixed.slice(0, numTags);
    }

});

// Global copy function
window.copyCaption = function(textId, hashId, btnElement) {
    const textInfo = document.getElementById(textId).innerText;
    const hashInfo = document.getElementById(hashId).innerText;
    
    // Create text to copy
    const fullText = `${textInfo}\n\n${hashInfo}`;
    
    navigator.clipboard.writeText(fullText).then(() => {
        // Visual feedback
        const originalIcon = btnElement.innerHTML;
        btnElement.innerHTML = '<i class="fa-solid fa-check"></i>';
        btnElement.classList.add('copied');
        
        setTimeout(() => {
            btnElement.innerHTML = originalIcon;
            btnElement.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Could not copy to clipboard.');
    });
};

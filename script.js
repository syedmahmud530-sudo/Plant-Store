// MOBILE MENU START
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
const menuIcon = document.getElementById('menu-icon');

if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
        menu.classList.toggle('hidden');
        menuIcon.classList.toggle('bi-list');
        menuIcon.classList.toggle('bi-x-lg');
    });
}
// MOBILE MENU END


// ACTIVE NAV LINK START
// Finds the current file name (e.g. about.html) and highlights its menu link
let currentPage = window.location.pathname.split('/').pop();
if (currentPage === '') {
    currentPage = 'index.html';
}

document.querySelectorAll('.nav-link').forEach(function (link) {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});
// ACTIVE NAV LINK END


// DATE AND TIME START
function showDateTime() {
    const box = document.getElementById('current-datetime');
    if (!box) return;

    const now = new Date();
    box.textContent = now.toLocaleString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

showDateTime();
setInterval(showDateTime, 1000); // update every second
// DATE AND TIME END


// PASTE PHASE 2 JAVASCRIPT HERE (QUIZ, MEMBERSHIP COLLAPSE)
// PLANT MATCHMAKER QUIZ START
// List of plants the quiz can recommend (add more plants here if you want)
const quizPlants = [
    { name: 'Snake Plant', light: ['low', 'medium', 'bright'], care: 'easy', petSafe: false, tip: 'Very tough. Water only every 2 to 3 weeks.' },
    { name: 'ZZ Plant', light: ['low', 'medium'], care: 'easy', petSafe: false, tip: 'Loves being ignored. Water when the soil is fully dry.' },
    { name: 'Spider Plant', light: ['medium', 'bright'], care: 'easy', petSafe: true, tip: 'Fast growing and produces baby plants.' },
    { name: 'Parlor Palm', light: ['low', 'medium'], care: 'easy', petSafe: true, tip: 'Elegant and happy in shady corners.' },
    { name: 'Calathea', light: ['medium'], care: 'moderate', petSafe: true, tip: 'Beautiful patterned leaves. Likes humid air.' },
    { name: 'Boston Fern', light: ['low', 'medium'], care: 'moderate', petSafe: true, tip: 'Keep the soil lightly moist at all times.' },
    { name: 'Monstera', light: ['medium', 'bright'], care: 'moderate', petSafe: false, tip: 'Grows big and bold with bright, indirect light.' },
    { name: 'Areca Palm', light: ['bright'], care: 'moderate', petSafe: true, tip: 'A lush, tropical look in a sunny room.' },
    { name: 'Fiddle Leaf Fig', light: ['bright'], care: 'expert', petSafe: false, tip: 'Dramatic but fussy. Keep it away from drafts.' },
    { name: 'Maidenhair Fern', light: ['medium'], care: 'expert', petSafe: true, tip: 'Delicate leaves. Never let the soil dry out.' }
];

const quizForm = document.getElementById('quiz-form');
const quizResult = document.getElementById('quiz-result');

if (quizForm && quizResult) {
    quizForm.addEventListener('submit', function (e) {
        e.preventDefault(); // stop the page from reloading

        // Read the three answers
        const light = quizForm.elements['light'].value;
        const care = quizForm.elements['care'].value;
        const pets = quizForm.elements['pets'].value;

        // Give each plant a score and keep the best one
        let best = null;
        let bestScore = -1;

        quizPlants.forEach(function (plant) {
            if (pets === 'yes' && !plant.petSafe) return; // skip toxic plants for pet owners

            let score = 0;
            if (plant.light.includes(light)) score += 2;
            if (plant.care === care) score += 1;

            if (score > bestScore) {
                bestScore = score;
                best = plant;
            }
        });

        const title = bestScore === 3 ? 'Your perfect match!' : 'Your closest match';
        const petText = best.petSafe ? 'Pet-safe' : 'Not pet-safe';
        const imgUrl = 'https://Placehold.co/300x300/2d6a4f/ffffff?text=' + encodeURIComponent(best.name);

        // Show the result
        quizResult.innerHTML =
            '<div class="bg-white rounded-2xl shadow p-6 flex flex-col sm:flex-row gap-6 items-center border-2 border-oasis-green">' +
            '<img src="' + imgUrl + '" alt="' + best.name + '" class="w-40 h-40 rounded-xl">' +
            '<div>' +
            '<p class="text-oasis-accent font-semibold">' + title + '</p>' +
            '<h3 class="font-heading text-2xl font-bold text-oasis-dark">' + best.name + '</h3>' +
            '<p class="mt-2">' + best.tip + '</p>' +
            '<p class="mt-2 text-sm font-medium">' + petText + ' | Care level: ' + best.care + '</p>' +
            '</div>' +
            '</div>';

        quizResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}
// PLANT MATCHMAKER QUIZ END


// MEMBERSHIP COLLAPSE START
const membershipBtn = document.getElementById('membership-btn');
const membershipBox = document.getElementById('membership-box');
const membershipIcon = document.getElementById('membership-icon');

if (membershipBtn && membershipBox) {
    membershipBtn.addEventListener('click', function () {
        const isOpen = membershipBox.classList.toggle('open');
        membershipBtn.setAttribute('aria-expanded', isOpen);
        membershipIcon.classList.toggle('bi-chevron-down', !isOpen);
        membershipIcon.classList.toggle('bi-chevron-up', isOpen);
    });
}
// MEMBERSHIP COLLAPSE END

// PASTE PHASE 3 JAVASCRIPT HERE (ADD TO CART, PLANT PARENT TIPS)
// ADD TO CART START
const cartTotal = document.getElementById('cart-total');
const cartMessage = document.getElementById('cart-message');
const addToCartBtn = document.getElementById('add-to-cart-btn');

// Calculates the total price from the chosen size and add-ons
function updateCartTotal() {
    const size = document.querySelector('input[name="size"]:checked');
    let total = Number(size.dataset.price);

    document.querySelectorAll('input[name="addon"]:checked').forEach(function (addon) {
        total += Number(addon.dataset.price);
    });

    cartTotal.textContent = '$' + total.toFixed(2);
    return total;
}

if (cartTotal && addToCartBtn) {
    // Recalculate whenever a size or add-on is changed
    document.querySelectorAll('input[name="size"], input[name="addon"]').forEach(function (input) {
        input.addEventListener('change', updateCartTotal);
    });

    addToCartBtn.addEventListener('click', function () {
        const size = document.querySelector('input[name="size"]:checked').value;
        const addons = [];
        document.querySelectorAll('input[name="addon"]:checked').forEach(function (addon) {
            addons.push(addon.value);
        });

        const addonText = addons.length > 0 ? ' with ' + addons.join(' and ') : ' (plant only)';
        cartMessage.innerHTML =
            '<div class="bg-oasis-light border border-oasis-green rounded-lg px-4 py-3 text-sm">' +
            '<i class="bi bi-check-circle-fill text-oasis-green"></i> ' +
            'Added to cart: <strong>' + size + ' Monstera' + addonText + '</strong> - ' + updateCartTotal().toLocaleString('en-US', { style: 'currency', currency: 'USD' }) +
            '</div>';
    });
}
// ADD TO CART END


// PLANT PARENT TIPS START
const tipForm = document.getElementById('tip-form');
const tipsList = document.getElementById('tips-list');

if (tipForm && tipsList) {
    tipForm.addEventListener('submit', function (e) {
        e.preventDefault(); // stop the page from reloading

        const name = document.getElementById('tip-name').value;
        const text = document.getElementById('tip-text').value;
        const photoFile = document.getElementById('tip-photo').files[0];

        // Use the customer's photo if they added one, otherwise a placeholder
        let photoUrl = 'https://Placehold.co/100x100/74c69d/1b4332?text=Plant';
        if (photoFile) {
            photoUrl = URL.createObjectURL(photoFile);
        }

        // Build the new tip card
        const card = document.createElement('article');
        card.className = 'tip-card bg-white rounded-2xl shadow p-5 flex gap-4';
        card.innerHTML =
            '<img alt="Customer plant photo" class="w-20 h-20 rounded-xl object-cover">' +
            '<div><h4 class="font-semibold text-oasis-dark"></h4><p class="text-sm mt-1"></p></div>';

        // textContent is used so typed text can never run as code
        card.querySelector('img').src = photoUrl;
        card.querySelector('h4').textContent = name;
        card.querySelector('p').textContent = text;

        tipsList.prepend(card); // new tip goes to the top
        tipForm.reset();
    });
}
// PLANT PARENT TIPS END

// PASTE PHASE 5 JAVASCRIPT HERE (CONTACT POPUP, LIVE CHAT)
// CONTACT FORM POPUP START
const contactForm = document.getElementById('contact-form');
const confirmPopup = document.getElementById('confirm-popup');
const popupText = document.getElementById('popup-text');
const popupClose = document.getElementById('popup-close');

function openPopup() {
    confirmPopup.classList.remove('hidden');
    confirmPopup.classList.add('flex');
}

function closePopup() {
    confirmPopup.classList.add('hidden');
    confirmPopup.classList.remove('flex');
}

if (contactForm && confirmPopup) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault(); // stop the page from reloading

        const name = document.getElementById('contact-name').value;
        popupText.textContent = 'Thank you, ' + name + '. Your message has been received and we will reply within one working day.';

        openPopup();
        contactForm.reset();
    });

    // Close with the button, a click on the dark background, or the Escape key
    popupClose.addEventListener('click', closePopup);
    confirmPopup.addEventListener('click', function (e) {
        if (e.target === confirmPopup) closePopup();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closePopup();
    });
}
// CONTACT FORM POPUP END


// LIVE CHAT START
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

// Sample answers. Add more keywords and replies here if you want.
const chatReplies = [
    { keywords: ['water'], reply: 'Most houseplants like water when the top 2 inches of soil feel dry. Water deeply and let the extra drain out.' },
    { keywords: ['pet', 'cat', 'dog'], reply: 'Spider Plant, Parlor Palm and Boston Fern are pet-safe. Monstera and Snake Plant are toxic, so keep them out of reach.' },
    { keywords: ['yellow'], reply: 'Yellow leaves usually mean too much water. Let the soil dry out a little and check that the pot drains well.' },
    { keywords: ['light', 'sun'], reply: 'Bright, indirect light suits most plants. Snake Plant and ZZ Plant also cope well with low light.' },
    { keywords: ['repot', 'pot'], reply: 'Repot in spring when roots poke out of the drainage holes. Choose a pot about one size larger.' },
    { keywords: ['hello', 'hi'], reply: 'Hello! Ask me anything about watering, light, pets or repotting.' }
];

// Adds one message bubble to the chat box
function addChatMessage(text, sender) {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble ' + sender;
    bubble.textContent = text; // textContent keeps typed text safe
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight; // scroll to the newest message
}

// Finds a matching answer, or gives a default one
function getBotReply(question) {
    const lower = question.toLowerCase();
    for (let i = 0; i < chatReplies.length; i++) {
        const found = chatReplies[i].keywords.some(function (word) {
            return lower.includes(word);
        });
        if (found) return chatReplies[i].reply;
    }
    return 'Great question! Please send us a message with the form above and our specialist will reply by email.';
}

// Shows the visitor message, then the specialist reply after a short delay
function sendChat(question) {
    addChatMessage(question, 'user');
    setTimeout(function () {
        addChatMessage(getBotReply(question), 'bot');
    }, 800);
}

if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const question = chatInput.value.trim();
        if (question === '') return;
        sendChat(question);
        chatInput.value = '';
    });

    // Quick question buttons send their own text
    document.querySelectorAll('.quick-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            sendChat(btn.textContent);
        });
    });
}
// LIVE CHAT END
// ONLINE IMAGES START
// Left side = text written on the placeholder image, right side = search word for the real photo.
// To get a different kind of photo, change the search word on the right.
const onlineWords = {
    'Lush Indoor Jungle': 'houseplant',
    'Monstera': 'monstera',
    'Pothos': 'pothos',
    'Bromeliad': 'bromeliad',
    'Fiddle Leaf': 'houseplant',
    'Fern': 'fern',
    'Succulents': 'succulent',
    'Snake Plant': 'houseplant',
    'Spider Plant': 'houseplant',
    'Fiddle Leaf Fig': 'houseplant',
    'Pet Friendly Set': 'houseplant',
    'Low Light Set': 'fern',
    'Air Purifying Set': 'plant',
    'Our Greenhouse': 'greenhouse',
    'Monstera Growth and Care': 'monstera',
    'Monstera Deliciosa': 'monstera',
    'Our Founders': 'garden',
    'Photo': 'plant'
};
// Team photos (Ayesha, Imran, Sadia, Rafi) are not listed, so they stay as placeholders.

document.querySelectorAll('img').forEach(function (img, index) {
    const oldSrc = img.getAttribute('src') || '';
    if (oldSrc.indexOf('placehold.co') === -1) return;

    // Read the text from the placeholder link, for example "Fern"
    const key = decodeURIComponent(oldSrc.split('text=')[1] || '').replace(/\+/g, ' ');
    const word = onlineWords[key];
    if (!word) return;

    // If the real photo fails to load, go back to the placeholder
    img.onerror = function () {
        img.onerror = null;
        img.src = oldSrc;
    };

    // The number after "lock=" keeps each photo different but stable
    img.src = 'https://loremflickr.com/800/600/' + word + '?lock=' + (index + 1);
});
// ONLINE IMAGES END

/* ==================================
   PERSONAL SETTINGS
================================== */

// CHANGE THIS to your actual relationship start date.
// Example: 15 February 2025
// JavaScript months: January = 0, February = 1, etc.

const relationshipStartDate = new Date(2024, 3, 22);


// SEVEN MEMORY CAPTIONS
const memories = [
    "Where our paths crossed ♡",
    "One to remember.",
    "A little piece of happiness.",
    "Nothing fancy, just us.",
    "One of those little moments.",
    "A memory to keep close.",
    "Our story is still growing. ♡"
];


// ==================================
// OPEN WHEN LETTERS
// ==================================

const letters = [

    {
        title: "Open when you miss me 💗",

        message: `Hey my favourite person,

Hey Charutha,

Missing me already? Hehe. I miss you too! ❤️


Honestly, sometimes I feel sad about it too. I miss those little moments when seeing you was so easy. I wish we could have a little more time together, just like before.

But hey, don't cry, okay? 🥺 Life is getting harder, bro! 😂 We have dreams to chase, goals to achieve and so many things waiting for us. We cannot always have everything the way we want, but that doesn't mean we're losing what we have.

So keep going, Charutha. Work hard, believe in yourself and chase your dreams. I know you can do amazing things. Even on the days when everything feels difficult, please don't give up on yourself.

And whenever you feel tired, lonely or miss me a little too much, remember that there's someone cheering for you, believing in you and wishing the very best for you.

We may not share the same lecture room anymore, but I hope we get to share so many more beautiful moments in life.

One day, we'll look back at these busy university days and laugh about how hard we tried to balance lectures, dreams and us.

Now wipe those tears, smile a little and go chase your dreams, my boy. I'm always rooting for you.🤍

Love you, brooo! Hehe. ♡

I miss you too. ♡`
    },

    {
        title: "Open when you're sad 🌷",

        message: `Hey love,

Take a deep breath.

You don't have to be happy every single day.
It's okay to have difficult moments.

I hope you never forget how capable
and special you are.

I wish I could make everything easier
with one hug.

Please take care of yourself.
You deserve beautiful things.

I'm always cheering for you. ♡`
    },

    {
        title: "Open when you need a smile 🧸",

        message: `Hiiii youuuu!

I hope you're smiling already.

Remember all our silly conversations
and those little moments that make
ordinary days feel special?

We need more of those, don't we?

Life can be serious enough.
Let's keep making room for laughter,
random talks and little adventures.

Here's one big smile from me. ♡`
    },

    {
        title: "Open before you sleep 🌙",

        message: `Goodnight my favourite person.

I hope today was kind to you.

Whatever happened today,
let it rest for now.

Tomorrow is another opportunity
to do beautiful things.

Take care of yourself,
sleep peacefully and remember
that someone is thinking of you.

Budu Sarnai Bubs

Sweet dreams. ♡`
    }

];


// ==================================
// RELATIONSHIP COUNTER
// ==================================

function updateCounter() {

    const now = new Date();

    const difference = now - relationshipStartDate;

    if (difference < 0) {

        ["days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).textContent = "0";
        });

        return;
    }

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor((totalSeconds % 86400) / 3600);

    const minutes = Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;

}

updateCounter();

setInterval(updateCounter, 1000);


// ==================================
// START JOURNEY
// ==================================

function startJourney() {

    document.getElementById("our-story").scrollIntoView({
        behavior: "smooth"
    });

    createHearts(20);

}


// ==================================
// MEMORY WALL POPUP
// ==================================

function openMemory(index) {

    const cards = document.querySelectorAll(".memory-card");

    const card = cards[index];

    const image = card.querySelector("img").src;

    document.getElementById("modalImage").src = image;

    document.getElementById("modalCaption").textContent =
        memories[index];

    document.getElementById("memoryModal").classList.add("show");

    document.body.style.overflow = "hidden";

}


// ==================================
// OPEN LETTER
// ==================================

function openLetter(index) {

    const selectedLetter = letters[index];

    document.getElementById("letterHeading").textContent =
        selectedLetter.title;

    document.getElementById("letterMessage").textContent =
        selectedLetter.message;

    document.getElementById("letterModal").classList.add("show");

    document.body.style.overflow = "hidden";

    createHearts(15);

}


// ==================================
// CLOSE MODALS
// ==================================

function closeModal(modalId) {

    document.getElementById(modalId).classList.remove("show");

    document.body.style.overflow = "";

}


// Close when clicking outside popup.

document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {

            modal.classList.remove("show");

            document.body.style.overflow = "";

        }

    });

});


// Close when pressing Escape.

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        document.querySelectorAll(".modal.show").forEach(modal => {

            modal.classList.remove("show");

        });

        document.body.style.overflow = "";

    }

});


// ==================================
// HIDDEN SECRET MESSAGE
// ==================================

let secretOpened = false;

function revealSecret() {

    if (secretOpened) return;

    secretOpened = true;

    const secret = document.getElementById("secretMessage");

    secret.classList.add("show");

    createHearts(30);

    secret.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ==================================
// 2027 NEW YEAR SURPRISE
// ==================================

let newYearOpened = false;

function revealNewYear() {

    if (newYearOpened) return;

    newYearOpened = true;

    const reveal = document.getElementById("finalReveal");

    const button = document.querySelector(".reveal-btn");

    reveal.classList.add("show");

    button.textContent = "A little surprise, just for you ♡";

    button.disabled = true;

    button.style.opacity = "0.7";

    createHearts(50);

    setTimeout(() => {

        reveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 200);

}


// ==================================
// FLOATING HEARTS
// ==================================

function createHearts(amount) {

    const container = document.getElementById("floating-hearts");

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("span");

        heart.className = "float-heart";

        heart.textContent =
            Math.random() > 0.5 ? "♡" : "♥";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        const duration = 4 + Math.random() * 5;

        heart.style.animationDuration =
            duration + "s";

        container.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, duration * 1000);

    }

}


// A few hearts occasionally appear.

setInterval(() => {

    createHearts(2);

}, 3500);

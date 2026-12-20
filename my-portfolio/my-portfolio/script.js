
// Get the heading element
const title = document.querySelector(".hero h2");

// Different professional titles
const titles = [
    "Software Developer",
    "Metallurgical Engineering Student",
    "Quantum Technology Enthusiast",
    "Technology Explorer"
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

// Typing animation function
function typeAnimation() {

    const currentTitle = titles[titleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    title.textContent = currentTitle.substring(0, characterIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && characterIndex === currentTitle.length) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && characterIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 400;
    }

    setTimeout(typeAnimation, speed);
}

// Start animation
typeAnimation();

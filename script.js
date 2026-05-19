function toggleSection(id) {
    let box = document.getElementById(id);

    if (!box) return; // safety check — prevents errors if ID doesn't exist

    if (box.style.maxHeight) {
        box.style.maxHeight = null;
    } else {
        box.style.maxHeight = box.scrollHeight + "px";
    }
}
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', function() {
    mobileNav.classList.toggle('open');
});

mobileNav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
        mobileNav.classList.remove('open');
    });
});

document.addEventListener('click', function(e) {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
    }
});
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
function copyEmail(btn) {
    navigator.clipboard.writeText('Emmandeveyra20@gmail.com');
    btn.textContent = 'Email Copied!';
    setTimeout(() => btn.textContent = 'Contact Me', 1500);
}
const readMoreBtn = document.getElementById('read-more');
const moreText = document.querySelector('.more-text');

readMoreBtn.addEventListener('click', () => {
    moreText.classList.toggle('show');

    if (moreText.classList.contains('show')){
        readMoreBtn.textContent = 'Read less';
    } else{
        readMoreBtn.textContent = 'Read More'
    }
});
const form = document.querySelector('.contact form');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch(form.action, { method: 'POST', body: new FormData(form) });
    alert('Message sent!');
    form.reset();
});
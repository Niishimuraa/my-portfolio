// Smooth scroll
document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', e => {

        e.preventDefault();

        const target = document.querySelector(
            link.getAttribute('href')
        );

        const offset = 100;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.pageYOffset -
            offset;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });

    });

});



const sections = document.querySelectorAll('.animated-section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    observer.observe(section);
});

const text = "Seja bem-vindo =)";
const typingElement = document.getElementById("typing");

let index = 0;

function type() {
    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(type, 130);
    }
}

type();

const themeButton = document.querySelector('svg');

themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');

    localStorage.setItem(
        'theme',
        document.body.classList.contains('light-theme')
            ? 'light'
            : 'dark'
    );
});

window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
});

document.querySelectorAll('.without-event').forEach(e => {

    e.addEventListener('click', e => {
        e.preventDefault();

        alert('Esse botão é apenas para demonstração, não tem funcionalidade real.');
    });
});

document.querySelectorAll('.send-email').forEach(e => {

    e.addEventListener('click', e => {
        e.preventDefault();

        alert('Email enviado com sucesso!');
    });
});
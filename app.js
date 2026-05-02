const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // Element ko'ringanda klass qo'shish
            observer.unobserve(entry.target); // Bir marta ishlagandan keyin to'xtatish
        }
    });
});

const box = document.querySelector('.box');
observer.observe(box);

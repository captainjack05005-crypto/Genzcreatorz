// 3D effects: mouse tilt and scroll flip-up
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Hero scene follows the mouse
    var hero = document.getElementById('home');
    var scene = document.getElementById('scene');

    if (hasMouse && hero && scene) {
        hero.addEventListener('pointermove', function (e) {
            var x = e.clientX / window.innerWidth - 0.5;
            var y = e.clientY / window.innerHeight - 0.5;
            scene.style.transform = 'rotateY(' + x * 30 + 'deg) rotateX(' + y * -30 + 'deg)';
        });
        hero.addEventListener('pointerleave', function () {
            scene.style.transform = '';
        });
    }

    var cards = document.querySelectorAll('.service-card, .project-card, .process-item');

    // Cards flip up when they scroll into view
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var card = entry.target;
                observer.unobserve(card);
                card.classList.add('in');
                // Remove helper classes after the animation so hover works normally
                setTimeout(function () { card.classList.remove('rise', 'in'); }, 900);
            });
        }, { threshold: 0.15 });

        cards.forEach(function (card) {
            card.classList.add('rise');
            observer.observe(card);
        });
    }

    // Cards tilt towards the mouse
    if (!hasMouse) return;

    cards.forEach(function (card) {
        card.classList.add('tilt');

        card.addEventListener('pointermove', function (e) {
            if (card.classList.contains('rise')) return;
            var box = card.getBoundingClientRect();
            var px = (e.clientX - box.left) / box.width;
            var py = (e.clientY - box.top) / box.height;
            card.classList.add('tilting');
            card.style.setProperty('--x', px * 100 + '%');
            card.style.setProperty('--y', py * 100 + '%');
            card.style.transform = 'perspective(800px) rotateY(' + (px - 0.5) * 14 +
                'deg) rotateX(' + (0.5 - py) * 14 + 'deg) translateY(-6px)';
        });

        card.addEventListener('pointerleave', function () {
            card.classList.remove('tilting');
            card.style.transform = '';
        });
    });
})();

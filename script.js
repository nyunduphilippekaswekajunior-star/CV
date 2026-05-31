document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Déclenchement automatique de l'animation des barres de progression (Langues)
    const progressBars = document.querySelectorAll('.progress');
    
    const animateLangBars = () => {
        progressBars.forEach(bar => {
            // Lecture du pourcentage stocké dans l'attribut HTML data-width
            const targetPercentage = bar.getAttribute('data-width');
            // Application de la largeur pour lancer la transition CSS
            bar.style.width = targetPercentage;
        });
    };

    // 2. Animation d'apparition au défilement (Scroll Intersection Observer)
    // Cette méthode moderne évite de surcharger les performances du navigateur
    const animatedElements = document.querySelectorAll('.animate-ready');

    const observerOptions = {
        root: null, // Zone d'affichage classique (viewport)
        threshold: 0.15 // Déclenche l'animation dès que 15% de la section est visible
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Ajout de la classe CSS qui passe l'opacité à 1 et remonte l'élément
                entry.target.classList.add('animate-active');
                // Une fois animé, on arrête de l'observer
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Lancement de l'observation sur chaque section de droite
    animatedElements.forEach(element => {
        sectionObserver.observe(element);
    });

    // On attend un court instant (400ms) après le chargement pour animer les barres de langues
    setTimeout(animateLangBars, 400);
});
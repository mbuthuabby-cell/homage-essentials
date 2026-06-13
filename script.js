document.addEventListener("DOMContentLoaded", () => {
    
    // Intersection Observer for scroll animations
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Handle Order Inquiry buttons
    const orderButtons = document.querySelectorAll('.order-btn');
    const subjectField = document.getElementById('subject-field');

    orderButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productName = e.target.getAttribute('data-product');
            
            // Auto-fill the subject line in the contact form
            subjectField.value = `Order Inquiry: ${productName}`;
            
            // Smooth scroll to the contact form
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            
            // Briefly highlight the input field
            subjectField.style.borderBottomColor = 'var(--antique-gold)';
            setTimeout(() => {
                subjectField.style.borderBottomColor = 'var(--stone-grey)';
            }, 1000);
        });
    });
});
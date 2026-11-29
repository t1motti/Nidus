document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for Discover Listings
    window.scrollToListings = () => {
        document.getElementById('filters').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // 2. Scroll Animation for Cards (Intersection Observer)
    const cards = document.querySelectorAll('.card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        observer.observe(card);
    });

    // 3. Filter Functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    card.classList.remove('hidden');
                    // Small delay to allow display:block to apply before animating opacity
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    // Wait for transition to finish before hiding
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 400);
                }
            });
        });
    });

    // 4. Modal Logic
    const modalOverlay = document.getElementById('modalOverlay');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const inquiryForm = document.getElementById('inquiryForm');
    const formContent = document.getElementById('formContent');
    const successMessage = document.getElementById('successMessage');

    const openModal = () => {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Reset states
        formContent.classList.remove('hidden');
        formContent.style.opacity = '1';
        formContent.style.transform = 'translateY(0)';
        successMessage.classList.remove('visible');
        inquiryForm.reset();
    };

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    openModalBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);

    // Close on clicking outside
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // 5. Form Submission & Success Animation
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('submitBtn');
        
        // Simulate loading state
        submitBtn.innerHTML = 'Sending...';
        submitBtn.style.opacity = '0.7';
        submitBtn.style.pointerEvents = 'none';

        setTimeout(() => {
            // Hide form, show success
            formContent.classList.add('hidden');
            formContent.style.opacity = '0';
            formContent.style.transform = 'translateY(-10px)';
            
            successMessage.classList.add('visible');

            // Reset button state for next time
            submitBtn.innerHTML = 'Send Inquiry';
            submitBtn.style.opacity = '1';
            submitBtn.style.pointerEvents = 'auto';

            // Auto close after 4 seconds
            setTimeout(() => {
                closeModal();
            }, 4000);

        }, 1000); // Simulate network request
    });
});

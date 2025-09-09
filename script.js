 // Initialize particles.js
        document.addEventListener('DOMContentLoaded', function() {
            // Simulate particles.js initialization
            console.log("Particles.js would be initialized here");
            
            // Typing effect
            const texts = ['Affordable.', 'Convenient.', 'Reliable.'];
            let textIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let typingDelay = 100;

            function type() {
                const currentText = texts[textIndex];
                const typingElement = document.getElementById('typing-text');
                
                if (isDeleting) {
                    typingElement.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                    typingDelay = 50;
                } else {
                    typingElement.textContent = currentText.substring(0, charIndex + 1);
                    charIndex++;
                    typingDelay = 100;
                }
                
                if (!isDeleting && charIndex === currentText.length) {
                    isDeleting = true;
                    typingDelay = 1000;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    typingDelay = 500;
                }
                
                setTimeout(type, typingDelay);
            }

            // Start typing effect
            type();

            // Category filtering
            const categoryButtons = document.querySelectorAll('.category-btn');
            const vehicleCards = document.querySelectorAll('.vehicle-card');
            
            categoryButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    categoryButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    button.classList.add('active');
                    
                    const category = button.getAttribute('data-category');
                    
                    // Show/hide vehicles based on category
                    vehicleCards.forEach(card => {
                        if (category === 'all' || card.getAttribute('data-type') === category) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });

            // FAQ functionality
            const faqItems = document.querySelectorAll('.faq-item');
            
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question');
                
                question.addEventListener('click', () => {
                    item.classList.toggle('active');
                });
            });

            // Stats counter animation
            const statsSection = document.querySelector('.stats');
            const statNumbers = document.querySelectorAll('.stat-number');
            let statsAnimated = false;
            
            function animateStats() {
                if (statsAnimated) return;
                
                const statValues = [850, 25000, 75, 200000];
                const statElements = [
                    document.getElementById('stat-vehicles'),
                    document.getElementById('stat-customers'),
                    document.getElementById('stat-locations'),
                    document.getElementById('stat-rides')
                ];
                
                statElements.forEach((element, index) => {
                    let current = 0;
                    const target = statValues[index];
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            clearInterval(timer);
                            element.textContent = target.toLocaleString() + (index === 0 ? '+' : '+');
                        } else {
                            element.textContent = Math.floor(current).toLocaleString() + (index === 0 ? '+' : '+');
                        }
                    }, 30);
                });
                
                statsAnimated = true;
            }
            
            // Intersection Observer for stats animation
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateStats();
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(statsSection);

            // Modal functionality
            const modal = document.getElementById('booking-modal');
            const bookNowBtn = document.getElementById('book-now-btn');
            const closeModal = document.getElementById('close-modal');
            const bookButtons = document.querySelectorAll('.book-btn');

            function openModal() {
                modal.style.display = 'flex';
            }

            function closeModalFunc() {
                modal.style.display = 'none';
            }

            bookNowBtn.addEventListener('click', function(e) {
                e.preventDefault();
                openModal();
            });

            closeModal.addEventListener('click', closeModalFunc);
            
            bookButtons.forEach(button => {
                button.addEventListener('click', openModal);
            });

            // Close modal when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target === modal) {
                    closeModalFunc();
                }
            });

            // Form validation
            const bookingForm = document.getElementById('booking-form');
            
            bookingForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Simple validation
                const vehicleType = document.getElementById('vehicle-type').value;
                const pickupDate = document.getElementById('pickup-date').value;
                const returnDate = document.getElementById('return-date').value;
                const fullName = document.getElementById('full-name').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                
                if (!vehicleType || !pickupDate || !returnDate || !fullName || !email || !phone) {
                    alert('Please fill all required fields');
                    return;
                }
                
                // If all valid, show success message
                alert('Booking successful! Check your email for confirmation.');
                closeModalFunc();
                bookingForm.reset();
            });

            // Newsletter form
            const newsletterForm = document.querySelector('.newsletter-form');
            
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = this.querySelector('input[type="email"]').value;
                
                if (email) {
                    alert('Thank you for subscribing to our newsletter!');
                    this.reset();
                }
            });
        });
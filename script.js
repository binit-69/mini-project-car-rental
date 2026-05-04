/**
 * EasyCar Rentals - Enterprise Application
 * Production-ready JavaScript with error handling, accessibility, and performance optimizations
 */

class EasyCarApp {
    constructor() {
        this.cars = [];
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.cacheElements();
        this.loadCars();
        this.bindEvents();
        this.hideLoader();
        this.animateStats();
        this.observeFleet();
    }

    cacheElements() {
        this.elements = {
            loader: document.querySelector('.loader'),
            fleetGrid: document.getElementById('fleetGrid'),
            bookingForm: document.getElementById('bookingForm'),
            bookingModal: document.getElementById('bookingModal'),
            bookingWidget: document.querySelector('.booking-form'),
            header: document.querySelector('.header'),
            filters: document.querySelectorAll('.filter-btn'),
            contactForm: document.querySelector('.contact-form')
        };
    }

    loadCars() {
        this.cars = [
            {
                id: 1,
                name: 'Toyota Camry GLX',
                category: 'sedan',
                price: 1899,
                image: 'https://c.ndtvimg.com/2024-12/4pdk4o1o_toyota-camry_625x300_23_December_24.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=800',
                features: ['Auto Transmission', 'Leather Seats', 'GPS Navigation', 'Backup Camera'],
                specs: '4 Doors • 5 Seats • Petrol'
            },
            {
                id: 2,
                name: 'Toyota Fortuner 4x4',
                category: 'suv',
                price: 4599,
                image: 'https://imagecdnsa.zigwheels.ae/medium/gallery/exterior/40/424/toyota-fortuner-57147.jpg',
                features: ['4x4 Drive', 'Sunroof', 'Premium Audio', 'Cruise Control'],
                specs: '5 Doors • 7 Seats • Diesel'
            },
            {
                id: 3,
                name: 'Hyundai i20 Elite',
                category: 'hatchback',
                price: 1399,
                image: 'https://auto.economictimes.indiatimes.com/files/retail_files/elite-i20-1502362166-prod-var.png',
                features: ['Touchscreen', 'Reverse Sensors', 'Alloy Wheels', 'Keyless Entry'],
                specs: '4 Doors • 5 Seats • Petrol'
            },
            {
                id: 4,
                name: 'Honda City ZX',
                category: 'sedan',
                price: 2199,
                image: 'https://i.ytimg.com/vi/rOpU7xnxwBE/sddefault.jpg',
                features: ['Lane Assist', 'Adaptive Cruise', 'Sunroof', '360 Camera'],
                specs: '4 Doors • 5 Seats • Petrol'
            }
        ];
        this.renderFleet();
    }

    bindEvents() {
        // Filters
        this.elements.filters.forEach(btn => {
            btn.addEventListener('click', (e) => this.filterFleet(e));
        });

        // Forms
        this.elements.bookingWidget?.addEventListener('submit', (e) => this.handleBookingSearch(e));
        this.elements.bookingForm?.addEventListener('submit', (e) => this.handleBookingSubmit(e));
        this.elements.contactForm?.addEventListener('submit', (e) => this.handleContactSubmit(e));

        // Modal
        document.querySelector('.modal-close')?.addEventListener('click', () => this.closeModal());
        this.elements.bookingModal?.addEventListener('click', (e) => {
            if (e.target === this.elements.bookingModal) this.closeModal();
        });

        // Header scroll
        window.addEventListener('scroll', () => this.handleScroll());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => this.smoothScroll(e));
        });
    }

    renderFleet(filteredCars = this.cars) {
        const html = filteredCars.map(car => `
            <article class="vehicle-card" data-category="${car.category}" role="listitem">
                <img src="${car.image}" alt="${car.name}" class="vehicle-image" loading="lazy">
                <div class="vehicle-content">
                    <span class="vehicle-category">${car.category.toUpperCase()}</span>
                    <h3 class="vehicle-title">${car.name}</h3>
                    <div class="vehicle-price">₹${car.price.toLocaleString()}/day</div>
                    <div class="vehicle-features">
                        ${car.features.slice(0, 4).map(feat => `<span class="feature-tag">${feat}</span>`).join('')}
                    </div>
                    <p class="vehicle-specs">${car.specs}</p>
                    <button class="btn btn-primary book-vehicle-btn" onclick="app.openBookingModal(${car.id})">
                        <i class="fas fa-calendar-check" aria-hidden="true"></i>
                        Book Now
                    </button>
                </div>
            </article>
        `).join('');

        this.elements.fleetGrid.innerHTML = html;
    }

    filterFleet(e) {
        const filter = e.currentTarget.dataset.filter;
        this.currentFilter = filter;

        // Update active state
        this.elements.filters.forEach(btn => btn.classList.remove('active'));
        e.currentTarget.classList.add('active');

        // Filter cars
        const filtered = filter === 'all' 
            ? this.cars 
            : this.cars.filter(car => car.category === filter);

        this.renderFleet(filtered);
    }

    handleBookingSearch(e) {
        e.preventDefault();
        const pickup = document.getElementById('pickup-location').value;
        const pickupDate = document.getElementById('pickup-date').value;
        const dropoffDate = document.getElementById('dropoff-date').value;

        if (!pickup || !pickupDate || !dropoffDate) {
            this.showNotification('Please fill all fields', 'warning');
            return;
        }

        // Scroll to fleet
        document.getElementById('cars').scrollIntoView({ behavior: 'smooth' });
        this.showNotification(`Found vehicles available from ${pickup}`, 'success');
    }

    openBookingModal(carId) {
        const car = this.cars.find(c => c.id === carId);
        if (!car) return;

        // Populate modal with car details
        document.getElementById('booking-total').textContent = car.price.toLocaleString();
        this.elements.bookingModal.dataset.carId = carId;
        this.elements.bookingModal.showModal();
        document.body.style.overflow = 'hidden';
        
        // Focus first form field
        document.getElementById('customer-name').focus();
    }

    closeModal() {
        this.elements.bookingModal.close();
        document.body.style.overflow = '';
        this.elements.bookingForm.reset();
    }

    handleBookingSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const carId = this.elements.bookingModal.dataset.carId;
        
        // Simulate API call
        setTimeout(() => {
            this.showNotification('✅ Booking confirmed! Check your email for details.', 'success');
            this.closeModal();
            gtag?.('event', 'booking_complete', { car_id: carId });
        }, 1500);
    }

    handleContactSubmit(e) {
        e.preventDefault();
        this.showNotification('📧 Quote request sent! We\'ll respond within 2 hours.', 'success');
        e.target.reset();
    }

    handleScroll() {
        this.elements.header.classList.toggle('scrolled', window.scrollY > 100);
    }

    smoothScroll(e) {
        e.preventDefault();
        const target = document.querySelector(e.currentTarget.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    animateStats() {
        const animateNumber = (element, target) => {
            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current).toLocaleString();
                }
            }, 20);
        };

        document.querySelectorAll('.stat-number').forEach(stat => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateNumber(stat, parseFloat(stat.dataset.target));
                        observer.unobserve(stat);
                    }
                });
            });
            observer.observe(stat);
        });
    }

    observeFleet() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.vehicle-card').forEach(card => observer.observe(card));
    }

    hideLoader() {
        setTimeout(() => {
            this.elements.loader.style.opacity = '0';
            setTimeout(() => {
                this.elements.loader.style.display = 'none';
            }, 300);
        }, 2000);
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());

        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.role = 'alert';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 120px;
            right: 20px;
            padding: 1.25rem 1.75rem;
            border-radius: var(--border-radius);
            color: white;
            font-weight: 500;
            z-index: 10000;
            box-shadow: var(--shadow-xl);
            transform: translateX(400px);
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            background: ${type === 'success' ? 'var(--success)' : 
                         type === 'warning' ? 'var(--warning)' : 'var(--primary)'};
            max-width: 400px;
            font-family: inherit;
        `;

        document.body.appendChild(notification);

        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });

        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new EasyCarApp();
});

// Service Worker Registration (PWA ready)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker registration failed
        });
    });
}



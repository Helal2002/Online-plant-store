document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Display Current Date & Time
    const datetimeDisplay = document.getElementById('datetime-display');
    
    function updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        };
        datetimeDisplay.textContent = now.toLocaleDateString('en-US', options);
    }
    
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute

    // 2. Mobile Navbar Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // 3. Collapsible Membership Section
    const membershipBtn = document.getElementById('membership-btn');
    const membershipContent = document.getElementById('membership-content');

    membershipBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        
        // Dynamic max-height for smooth CSS transition
        if (membershipContent.style.maxHeight) {
            membershipContent.style.maxHeight = null;
        } else {
            membershipContent.style.maxHeight = membershipContent.scrollHeight + "px";
        }
    });

    // 4. Smart Plant Matchmaker (Recommendation Engine Logic)
    // Simulating a database of plant objects
    const plantDatabase = [
        { name: "Snake Plant", sunlight: "low", maintenance: "low", pets: "no", img: "https://images.unsplash.com/photo-1593482782164-8c88f1190bc1?auto=format&fit=crop&w=150&q=80" },
        { name: "Cast Iron Plant", sunlight: "low", maintenance: "low", pets: "yes", img: "https://images.unsplash.com/photo-1604762512526-b7ce049b576d?auto=format&fit=crop&w=150&q=80" },
        { name: "Monstera Deliciosa", sunlight: "bright", maintenance: "medium", pets: "no", img: "https://images.unsplash.com/photo-1485900561570-07e32af5cc18?auto=format&fit=crop&w=150&q=80" },
        { name: "Spider Plant", sunlight: "bright", maintenance: "low", pets: "yes", img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=150&q=80" },
        { name: "Fiddle Leaf Fig", sunlight: "direct", maintenance: "high", pets: "no", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=150&q=80" },
        { name: "Ponytail Palm", sunlight: "direct", maintenance: "low", pets: "yes", img: "https://images.unsplash.com/photo-1545241047-6083a36a1c08?auto=format&fit=crop&w=150&q=80" }
    ];

    const plantForm = document.getElementById('plant-maker-form');
    const resultDiv = document.getElementById('match-result');

    plantForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get user preferences
        const prefSunlight = document.getElementById('sunlight').value;
        const prefMaintenance = document.getElementById('maintenance').value;
        const prefPets = document.getElementById('pets').value;

        // Filter the engine
        const matches = plantDatabase.filter(plant => {
            return plant.sunlight === prefSunlight && 
                   plant.maintenance === prefMaintenance && 
                   plant.pets === prefPets;
        });

        // Display results
        resultDiv.classList.remove('hidden');
        if (matches.length > 0) {
            const plant = matches[0]; // Get the best match
            resultDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 20px; justify-content: center; text-align: left;">
                    <img src="${plant.img}" alt="${plant.name}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover;">
                    <div>
                        <h3 style="color: var(--primary-color); margin-bottom: 5px;">Your Perfect Match: <br> ${plant.name}</h3>
                        <p>This plant matches your exact criteria for care and environment!</p>
                    </div>
                </div>
            `;
        } else {
            // Fallback if combination doesn't exist in dummy data
            resultDiv.innerHTML = `
                <h3 style="color: var(--accent-color);">It's a tough match!</h3>
                <p>We couldn't find an exact match in our current stock, but we highly recommend checking out our <strong>ZZ Plant</strong> — it survives almost anywhere!</p>
            `;
        }
    });
});





document.addEventListener('DOMContentLoaded', () => {
    // ... [Keep all your existing JS code from index.html here] ...

    // ==========================================
    // Contact Form Logic & Popup Modal
    // ==========================================
    const contactForm = document.getElementById('main-contact-form');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');

    // Only run this script if the contact form exists on the current page
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // CRUCIAL REQUIREMENT: Prevent default form submission
            e.preventDefault();

            // 1. Show the success modal
            successModal.classList.remove('hidden');

            // 2. Reset the form fields automatically
            contactForm.reset();
        });

        // Logic to close the popup window
        closeModalBtn.addEventListener('click', function() {
            successModal.classList.add('hidden');
        });

        // Allow closing modal by clicking outside the box
        successModal.addEventListener('click', function(e) {
            if (e.target === successModal) {
                successModal.classList.add('hidden');
            }
        });
    }
});
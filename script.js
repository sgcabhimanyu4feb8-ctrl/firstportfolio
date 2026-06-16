// Add a subtle background color change on scroll to the nav
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(11, 11, 12, 0.95)';
        nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        nav.style.background = 'rgba(11, 11, 12, 0.9)';
        nav.style.boxShadow = 'none';
    }
});


// --- DYNAMIC NAV LINK DOT NAVIGATION ---
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', function() {
        // 1. Remove the active class from whichever link currently has it
        navLinks.forEach(item => item.classList.remove('active'));
        
        // 2. Add the active class to the link that was just clicked
        this.classList.add('active');
    });
});

// // Handle Contact Form Submission
// const contactForm = document.getElementById('contactForm');
// if (contactForm) {
//     contactForm.addEventListener('submit', (e) => {
//         e.preventDefault();
        
//         // Grab the submit button
//         const submitBtn = contactForm.querySelector('button[type="submit"]');
//         const originalText = submitBtn.innerHTML;
        
//         // Simulate sending state
//         submitBtn.innerHTML = 'Sending...';
//         submitBtn.style.backgroundColor = '#fff';
        
//         setTimeout(() => {
//             submitBtn.innerHTML = 'Message Sent ✓';
//             submitBtn.style.backgroundColor = 'var(--accent-yellow)';
//             contactForm.reset();
            
//             // Revert back after 3 seconds
//             setTimeout(() => {
//                 submitBtn.innerHTML = originalText;
//             }, 3000);
//         }, 1500);
//     });
// }



// --- THEME TOGGLE LOGIC ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// 1. Check if the user already has a saved preference in their browser
const currentTheme = localStorage.getItem('theme');

// 2. If they saved 'light' previously, apply it immediately on load
if (currentTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.innerText = '🌙'; // Change icon to moon
}

// 3. Listen for clicks on the toggle button
themeToggle.addEventListener('click', () => {
    // Toggle the class on the body
    body.classList.toggle('light-mode');
    
    // Check if the light mode is currently active
    if (body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light'); // Save preference
        themeToggle.innerText = '🌙';           // Change icon to moon
    } else {
        localStorage.setItem('theme', 'dark');  // Save preference
        themeToggle.innerText = '☀️';           // Change icon to sun
    }
});



const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stop page reload
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending...';
        
        // 1. Get the values from your inputs (Make sure your HTML inputs have IDs or use this method)
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // 2. Put your Discord Webhook URL here
        const webhookUrl = 'https://discord.com/api/webhooks/1516332535041232966/3-_XtSruVw0_qupr8v6zgxaCXnyCBjILgDR37JDGg-smugRxlnOmcoFgh_xTlfnEdPhy';

        // 3. Format the message for Discord
        const payload = {
            content: `**New Portfolio Message!**\n**From:** ${name} (${email})\n**Message:** ${message}`
        };

        try {
            // 4. Send the data to Discord
            await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            submitBtn.innerHTML = 'Message Sent ✓';
            submitBtn.style.backgroundColor = 'var(--accent-yellow)';
            contactForm.reset();
        } catch (error) {
            submitBtn.innerHTML = 'Error Sending ✕';
        }

        // Revert button text after 3 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.backgroundColor = ''; // Reset to default CSS
        }, 3000);
    });
}
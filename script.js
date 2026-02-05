// DOM Elements
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const downloadResumeBtn = document.getElementById('downloadResume');
const resumeModal = document.getElementById('resumeModal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const confirmDownloadBtn = document.getElementById('confirmDownload');
const backToTopBtn = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Download Resume Modal
downloadResumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    resumeModal.style.display = 'flex';
});

// Close modal when clicking X or Cancel
closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        resumeModal.style.display = 'none';
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === resumeModal) {
        resumeModal.style.display = 'none';
    }
});

// Confirm Download Button
confirmDownloadBtn.addEventListener('click', () => {
    // In a real implementation, this would download the actual resume PDF
    // For demo purposes, we'll simulate a download
    
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = 'https://example.com/R.Gayathri.pdf'; // Replace with actual resume URL
    link.download = 'R.Gayathri.pdf';
    
    // Simulate click to trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Close modal
    resumeModal.style.display = 'none';
    
    // Show success message
    alert('Resume download started! In a real implementation, this would download your actual resume PDF.');
});

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = 'flex';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Contact Form Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
    const message = contactForm.querySelector('textarea').value;
    
    // In a real implementation, you would send this data to a server
    // For demo purposes, we'll just show an alert
    console.log('Form submitted:', { name, email, subject, message });
    
    alert(`Thank you, ${name}! Your message has been sent. In a real implementation, this would be sent to Gayathri's email.`);
    
    // Reset form
    contactForm.reset();
});

// Animate skill bars when scrolled into view
const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-level');
    const skillsSection = document.querySelector('.skills');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0';
                    
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 300);
                });
                
                // Stop observing after animation
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if (skillsSection) {
        observer.observe(skillsSection);
    }
};

// Initialize animations when page loads
window.addEventListener('DOMContentLoaded', () => {
    animateSkillBars();
    
    // Add current year to footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '20px 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});
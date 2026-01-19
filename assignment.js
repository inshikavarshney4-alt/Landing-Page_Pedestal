document.addEventListener("DOMContentLoaded", function() {
    // Pedestal ke real links yahan set karein
    const pedestalLinks = {
        facebook: "https://www.facebook.com/pedestalcss",
        instagram: "https://www.instagram.com/pedestalcss",
        linkedin: "https://www.linkedin.com/company/pedestalcss",
        twitter: "https://twitter.com/pedestalcss",
        youtube: "https://www.youtube.com/@pedestalcss"
    };

    // Mapping classes to links
    const linkMap = {
        ".facebook-link": pedestalLinks.facebook,
        ".instagram-link": pedestalLinks.instagram,
        ".linkedin-link": pedestalLinks.linkedin,
        ".twitter-link": pedestalLinks.twitter,
        ".youtube-link": pedestalLinks.youtube
    };

    // Loop through each link and set the href + target
    Object.keys(linkMap).forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            el.setAttribute("href", linkMap[selector]);
            el.setAttribute("target", "_blank"); // Naye tab mein kholne ke liye
            el.setAttribute("rel", "noopener noreferrer"); // Security ke liye
        });
    });
});
// FAQ Accordion Toggle Logic
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
        const isOpen = item.hasAttribute('open');
        
        // Optional: Close other open FAQs when one is clicked
        if (!isOpen) {
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) otherItem.removeAttribute('open');
            });
        }
    });
});
document.querySelectorAll('.slider-container').forEach(slider => {
    const wrapper = slider.querySelector('.logo-wrapper');
    const leftBtn = slider.querySelector('.nav-btn.left');
    const rightBtn = slider.querySelector('.nav-btn.right');

    let scrollAmount = 0;
    const scrollStep = 220;

    rightBtn.addEventListener('click', () => {
        scrollAmount += scrollStep;
        wrapper.style.transform = `translateX(-${scrollAmount}px)`;
    });

    leftBtn.addEventListener('click', () => {
        scrollAmount -= scrollStep;
        if (scrollAmount < 0) scrollAmount = 0;
        wrapper.style.transform = `translateX(-${scrollAmount}px)`;
    });
});


// Initialize Sliders
document.addEventListener("DOMContentLoaded", () => {
    setupSlider('.pedestal-logos-section'); // For Accolades and Clients
});
function toggleAccordion(element) {
    const item = element.parentElement;
    const content = item.querySelector(".accordion-content");
    const symbol = element.querySelector(".symbol");

    if (content.style.display === "block") {
        content.style.display = "none";
        symbol.innerHTML = "+";
    } else {
        content.style.display = "block";
        symbol.innerHTML = "−";
    }
}
const ctx = document.getElementById('salaryChart');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: [
            'Full Stack Engineer',
            'Senior Full Stack Engineer',
            'Technical Lead',
            'Principal Developer',
            'Technical Architect'
        ],
        datasets: [{
            label: 'Average Salary (₹ LPA)',
            data: [4, 6, 9, 14, 15],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Salary (₹ LPA)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Career Levels'
                }
            }
        }
    }
});
function toggleModule(header) {
  const content = header.nextElementSibling;
  const icon = header.querySelector(".icon");

  if (content.style.display === "block") {
    content.style.display = "none";
    icon.textContent = "+";
  } else {
    content.style.display = "block";
    icon.textContent = "-";
  }
}

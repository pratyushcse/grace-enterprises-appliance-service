const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});


const counters = document.querySelectorAll(".counter");
const statisticsSection = document.querySelector(".statistics-section");

let countersStarted = false;

function startCounters() {
    if (countersStarted) {
        return;
    }

    countersStarted = true;

    counters.forEach((counter) => {
        const target = Number(counter.dataset.target);
        const duration = 1800;
        const intervalTime = 20;
        const totalSteps = duration / intervalTime;
        const increment = target / totalSteps;

        let currentValue = 0;

        const counterInterval = setInterval(() => {
            currentValue += increment;

            if (currentValue >= target) {
                counter.textContent = target.toLocaleString("en-IN");
                clearInterval(counterInterval);
                return;
            }

            counter.textContent = Math.floor(currentValue).toLocaleString("en-IN");
        }, intervalTime);
    });
}

if (statisticsSection) {
    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    startCounters();
                    counterObserver.unobserve(statisticsSection);
                }
            });
        },
        {
            threshold: 0.35
        }
    );

    counterObserver.observe(statisticsSection);
}

/* FAQ Accordion */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const icon = question.querySelector("i");

    question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        faqItems.forEach((otherItem) => {
            otherItem.classList.remove("active");

            const otherIcon = otherItem.querySelector(".faq-question i");
            otherIcon.classList.remove("fa-minus");
            otherIcon.classList.add("fa-plus");
        });

        if (!isActive) {
            item.classList.add("active");
            icon.classList.remove("fa-plus");
            icon.classList.add("fa-minus");
        }
    });
});



/* Prevent selecting old dates */

const serviceDateInput = document.getElementById("serviceDate");

if (serviceDateInput) {
    const today = new Date().toISOString().split("T")[0];
    serviceDateInput.min = today;
}

/* Dynamic Footer Year */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* Back to Top Button */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 600) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

document.getElementById("currentYear").textContent =
new Date().getFullYear();
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. LOADING SCREEN TIMEOUT
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 500);
    }, 1500);

    // 2. RESPONSIVE NAVBAR MODERN
    const burger = document.querySelector(".burger");
    const nav = document.querySelector(".nav-links");
    
    burger.addEventListener("click", () => {
        nav.classList.toggle("nav-active");
        burger.classList.toggle("toggle");
    });

    // 3. DARK / LIGHT MODE TOGGLE
    const themeToggle = document.querySelector(".theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    
    themeToggle.addEventListener("click", () => {
        const currentTheme = document.body.getAttribute("data-theme");
        if (currentTheme === "light") {
            document.body.removeAttribute("data-theme");
            themeIcon.className = "fas fa-moon";
        } else {
            document.body.setAttribute("data-theme", "light");
            themeIcon.className = "fas fa-sun";
        }
    });

    // 4. ANIMASI SCROLL INTERAKTIF
    const scrollElements = document.querySelectorAll(".animate-scroll");
    
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
    };
    
    const displayScrollElement = (element) => {
        element.classList.add("show");
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.15)) {
                displayScrollElement(el);
            }
        });
    };
    
    window.addEventListener("scroll", () => {
        handleScrollAnimation();
        
        // Fitur Back to Top Button visibility
        const bttButton = document.getElementById("backToTop");
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            bttButton.style.display = "block";
        } else {
            bttButton.style.display = "none";
        }
    });

    document.getElementById("backToTop").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 5. CHART.JS VISUALISASI DATA
    // Grafik Kebocoran Data (Bar)
    const ctxLeak = document.getElementById('leakChart').getContext('2d');
    new Chart(ctxLeak, {
        type: 'bar',
        data: {
            labels: ['Tokopedia (2020)', 'BPJS Kesehatan (2021)', 'PDNS 2 (2024)', 'KPU RI (2024-2026)'],
            datasets: [{
                label: 'Jumlah Data Terdampak (Juta)',
                data: [91, 279, 15, 204], // estimasi data representatif akademik
                backgroundColor: [
                    'rgba(59, 130, 246, 0.6)',
                    'rgba(6, 182, 212, 0.6)',
                    'rgba(239, 68, 68, 0.6)',
                    'rgba(245, 158, 11, 0.6)'
                ],
                borderColor: [
                    '#3b82f6', '#06b6d4', '#ef4444', '#f59e0b'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } }
            }
        }
    });

    // Grafik Jenis Serangan (Pie)
    const ctxType = document.getElementById('typeChart').getContext('2d');
    new Chart(ctxType, {
        type: 'pie',
        data: {
            labels: ['Eksploitasi API/Data Leak', 'Ransomware', 'Credential Stuffing/Insiders', 'Phishing'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ['#06b6d4', '#ef4444', '#3b82f6', '#f59e0b']
            }]
        },
        options: {
            responsive: true
        }
    });
});
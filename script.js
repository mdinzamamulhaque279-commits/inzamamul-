document.addEventListener('DOMContentLoaded', () => {
    // Populate Data
    const data = portfolioData;

    // Hero & Footer
    document.getElementById('hero-name').textContent = data.personal.name;
    document.getElementById('hero-title').textContent = data.personal.title;
    document.getElementById('hero-intro').textContent = data.personal.about.split('\n')[0];
    document.getElementById('hero-img').src = data.personal.profilePhoto;
    
    document.getElementById('footer-name').textContent = data.personal.name;
    document.getElementById('footer-title').textContent = data.personal.profession;

    // About
    document.getElementById('about-role').textContent = data.personal.profession;
    document.getElementById('about-text').innerHTML = data.personal.about.split('\n').map(p => `<p>${p}</p>`).join('');
    document.getElementById('about-img').src = data.personal.profilePhoto;
    document.getElementById('cv-btn').href = data.personal.cvUrl;

    const statsContainer = document.getElementById('about-stats');
    data.stats.forEach(stat => {
        statsContainer.innerHTML += `<div class="bg-gray-800 p-3 rounded text-center text-sm border border-gray-700 text-accent">${stat}</div>`;
    });

    // Social Links
    const socialIcons = {
        facebook: 'fa-facebook', instagram: 'fa-instagram', linkedin: 'fa-linkedin',
        behance: 'fa-behance', dribbble: 'fa-dribbble', fiverr: 'fa-fiverr', upwork: 'fa-upwork'
    };

    const renderSocials = (containerId) => {
        const container = document.getElementById(containerId);
        Object.entries(data.socialLinks).forEach(([platform, url]) => {
            if(url && url !== '#') {
                container.innerHTML += `<a href="${url}" target="_blank" class="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-accent hover:text-white transition"><i class="fa-brands ${socialIcons[platform]}"></i></a>`;
            }
        });
    };
    renderSocials('hero-social');
    renderSocials('footer-social');

    // Contact
    document.getElementById('contact-email').textContent = data.personal.email;
    document.getElementById('contact-phone').textContent = data.personal.phone;
    document.getElementById('whatsapp-btn').href = `https://wa.me/${data.personal.phone}`;

    // Services
    const servicesGrid = document.getElementById('services-grid');
    data.services.forEach(service => {
        servicesGrid.innerHTML += `
            <div class="service-card bg-gray-900 border border-gray-800 p-8 rounded-xl transition duration-300">
                <div class="w-14 h-14 bg-gray-800 rounded-lg flex items-center justify-center text-accent text-2xl mb-6">
                    <i class="${service.icon}"></i>
                </div>
                <h3 class="text-xl font-bold text-white mb-3">${service.title}</h3>
                <p class="text-gray-400">${service.description}</p>
            </div>
        `;
    });

    // Skills
    const renderSkills = (skills, containerId) => {
        const container = document.getElementById(containerId);
        skills.forEach(skill => {
            container.innerHTML += `
                <div>
                    <div class="flex justify-between mb-1">
                        <span class="font-medium text-gray-300">${skill.name}</span>
                        <span class="text-accent">${skill.level}%</span>
                    </div>
                    <div class="w-full bg-gray-800 rounded-full h-2">
                        <div class="bg-accent h-2 rounded-full skill-bar-fill" style="width: ${skill.level}%"></div>
                    </div>
                </div>
            `;
        });
    };
    renderSkills(data.skills.design, 'design-skills');
    renderSkills(data.skills.marketing, 'marketing-skills');

    // Experience & Education
    const renderTimeline = (items, containerId) => {
        const container = document.getElementById(containerId);
        if(!items || items.length === 0) return;
        items.forEach(item => {
            container.innerHTML += `
                <div class="relative pl-6 border-l-2 border-gray-800 before:content-[''] before:absolute before:w-3 before:h-3 before:bg-accent before:rounded-full before:-left-[7px] before:top-2">
                    <h4 class="font-bold text-white">${item.title}</h4>
                    <p class="text-gray-400 text-sm mb-1">${item.company || item.duration}</p>
                    ${item.company && item.duration ? `<span class="text-xs text-accent bg-accent/10 px-2 py-1 rounded inline-block mt-1">${item.duration}</span>` : ''}
                </div>
            `;
        });
    };
    renderTimeline(data.experience, 'exp-list');
    renderTimeline(data.education, 'edu-list');
    renderTimeline(data.certifications, 'cert-list');

    // Portfolio
    const filtersContainer = document.getElementById('portfolio-filters');
    const portfolioGrid = document.getElementById('portfolio-grid');
    
    data.portfolioCategories.forEach((cat, index) => {
        filtersContainer.innerHTML += `
            <button class="filter-btn px-4 py-2 rounded-full text-sm font-medium transition ${index === 0 ? 'bg-accent text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}" data-filter="${cat}">${cat}</button>
        `;
    });

    const renderPortfolio = (category) => {
        portfolioGrid.innerHTML = '';
        const filtered = category === 'All' ? data.portfolio : data.portfolio.filter(p => p.category === category);
        
        filtered.forEach(project => {
            portfolioGrid.innerHTML += `
                <div class="portfolio-item bg-gray-900 rounded-xl overflow-hidden border border-gray-800 cursor-pointer group" onclick="openModal(${project.id})">
                    <div class="h-48 overflow-hidden relative">
                        <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110">
                        <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                            <span class="bg-accent text-white px-4 py-2 rounded-full text-sm">View Project</span>
                        </div>
                    </div>
                    <div class="p-6">
                        <span class="text-xs text-accent font-medium uppercase tracking-wider block mb-2">${project.category}</span>
                        <h3 class="text-lg font-bold text-white mb-2 line-clamp-1">${project.title}</h3>
                        <p class="text-gray-400 text-sm line-clamp-2">${project.description}</p>
                    </div>
                </div>
            `;
        });
    };
    renderPortfolio('All');

    // Filter functionality
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('bg-accent', 'text-white');
                b.classList.add('bg-gray-800', 'text-gray-300');
            });
            e.target.classList.remove('bg-gray-800', 'text-gray-300');
            e.target.classList.add('bg-accent', 'text-white');
            renderPortfolio(e.target.dataset.filter);
        });
    });

    // Mobile Menu
    const mobileBtn = document.getElementById('mobile-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links').cloneNode(true);
    navLinks.classList.remove('hidden', 'md:flex', 'items-center', 'space-x-6');
    navLinks.classList.add('flex', 'flex-col', 'space-y-4');
    mobileMenu.appendChild(navLinks);

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });
});

// Modal Logic
window.openModal = (id) => {
    const project = portfolioData.portfolio.find(p => p.id === id);
    if(project) {
        document.getElementById('modal-img').src = project.image;
        document.getElementById('modal-category').textContent = project.category;
        document.getElementById('modal-title').textContent = project.title;
        document.getElementById('modal-desc').textContent = project.details;
        document.getElementById('modal-tools').textContent = project.tools;
        document.getElementById('modal-results').textContent = project.results;
        document.getElementById('portfolio-modal').classList.remove('hidden');
    }
};

document.getElementById('close-modal').addEventListener('click', () => {
    document.getElementById('portfolio-modal').classList.add('hidden');
});

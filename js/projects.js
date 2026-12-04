// Projects Modal Functionality
const projectData = {
    1: {
        title: 'BagRovr',
        description: 'BagRovr, short for Baguio Route Optimization for Visitor Recommendations is an AI powered tourist assistant that can help you with your needs while staying in Baguio City. Need help in making an itinerary? BagRovr has you covered! Need help navigating through the city? BagRovr has you covered! Need help finding a place to stay? BagRovr has you covered! Need a travel guide to make your stay pleasant? BagRovr has you covered!',
        image1: 'assets/images/Bagrovr.png',
        image2: 'assets/images/Bagrovr-detail.png',
        tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'React', 'Vercel'],
        demoLink: 'https://sites.google.com/view/bagrovr/home',
        repoLink: 'https://github.com/KielCultura/BAGROVR'
    },
    2: {
        title: 'Alma Mortis',
        description: 'As the player explores the abandoned campus, they uncover fragments of a journal left behind by their mothers cryptic writings that hint at a legacy buried beneath the institutions foundations. Each discovery draws the player closer to the truth: the university was not simply shut down, but silenced. Will they expose the reason behind the schools closure, or become entangled in the same darkness that consumed it? The game challenges the player to piece together puzzles for cognitive gain. A family-driven storyline creates emotional connection, personal stakes, making the mystery more impactful. Engaging gameplay ensures players are constantly challenged in different ways.',
        image1: 'assets/images/Alma Mortis.jpg',
        image2: null,
        tech: ['Lua', 'Roblox Studio', 'Blender'],
        demoLink: 'https://www.roblox.com/games/115965163059866/Alma-Mortis',
    },
    3: {
        title: 'The Dating Counsel',
        description: 'The Dating Counsel is a fun AI powered website, where you ask dating advice. It is a project that I made for fun, and it is not meant to be taken seriously. It is just a way for me to practice my web development skills and have fun with AI. The website is built with Vercel and Groq API, it can give you advice on various dating topics. It is a great way to get some quick advice or just have some fun with AI.',
        image1: 'assets/images/Datingcounsel.png',
        image2: null,
        tech: ['Groq API', 'Vercel', 'HTML', 'CSS', 'JavaScript'],
        demoLink: 'https://thedatingcounsel.vercel.app',
        repoLink: 'https://github.com/KielCultura/thedatingcounsel'
    },
    4: {
        title: 'PasaU',
        description: 'PasaU is a university-centric web application that matches students in need of academic resources with those having access to the required resources. The platform aims to create an affordable and accessible marketplace for educational materials and promote sustainability by enabling students to sell, swap, and donate academic resources.',
        image1: 'assets/images/PasaU.png',
        image2: 'assets/images/PasaU-Details.png',
        tech: ['HTML', 'CSS', 'SQL', 'JavaScript'],
        demoLink: 'https://pasau.vercel.app',
        repoLink: 'N/A'
    },
    5: {
        title: 'Pusong Sumasalisi',
        description: 'A Filipino original Vocaloid song using Megurine Luka and a fusion of rondalla-esque music. "My heart belongs to you. This heart that wanders secretly. I do not want to leave just yet."',
        image1: 'assets/images/PusoSumasalisi.jpg',
        image2: null,
        tech: ['Vocaloid', 'Bandlab DAW', 'MIDI', 'Synthesis', 'Krita', 'Adobe AE', 'Filmora', 'Canva'],
        demoLink: 'https://www.youtube.com/watch?v=LT1200DD-ck',
    },
    6: {
        title: 'Tsuneo (BETA)',
        description: 'An UTAU voicebank that I created using my own voice. It features a deep baritone sound, currently available in Japanese. You can listen to a demo here: <a href="https://www.youtube.com/watch?v=9OarZyaEIjY" target="_blank" style="color: #d8d0c2; text-decoration: underline;">https://www.youtube.com/watch?v=9OarZyaEIjY</a>',
        image1: 'assets/images/Tsuneo.png',
        image2: null,
        tech: ['UTAU', 'Music', 'Voice Synthesis', 'Concatenation'],
        demoLink: 'https://drive.google.com/file/d/1w7QwuEud2NE6bXJ1bDbMKO7A28dAkdsp/view?usp=sharing',
    },

    7: {
        title: 'Insight',
        description: 'Insight is a web application that allows students to tutor their peers. It is a project created for the University of the Cordilleras ICT Hackathon, winning 3rd place overall',
        image1: 'assets/images/Insight.png',
        image2: 'assets/images/Insight-detail.jpg',
        tech: ['HTML', 'CSS', 'JavaScript'],
        demoLink: 'https://kielcultura.github.io/campusgig/',
        repoLink: 'https://github.com/KielCultura/campusgig'
    }
};

function openModal(projectId) {
    const project = projectData[projectId];
    const modal = document.getElementById('projectModal');

    // Update modal content
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').innerHTML = project.description;
    document.getElementById('modalImage1').src = project.image1;
    const modalImage2 = document.getElementById('modalImage2');
    if (project.image2) {
        modalImage2.src = project.image2;
        modalImage2.style.display = 'block';
    } else {
        modalImage2.removeAttribute('src');
        modalImage2.style.display = 'none';
    }

    // Update tech tags
    const techContainer = document.querySelector('.tech-tags');
    techContainer.innerHTML = project.tech
        .map(tech => `<span class="tech-tag">${tech}</span>`)
        .join('');

    // Update links
    const demoLinkElement = document.getElementById('demoLink');
    if (project.demoLink && project.demoLink !== '#') {
        demoLinkElement.href = project.demoLink;
        demoLinkElement.style.display = 'inline-block';
    } else {
        demoLinkElement.style.display = 'none';
    }
    
    // Conditionally show repo link
    const repoLinkElement = document.getElementById('repoLink');
    if (project.repoLink && project.repoLink !== '#' && project.repoLink !== 'N/A') {
        repoLinkElement.href = project.repoLink;
        repoLinkElement.style.display = 'inline-block';
    } else {
        repoLinkElement.style.display = 'none';
    }

    // Show modal with animation
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('projectModal');
    
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});

const skills = [
    { title: 'Python Tutoring', category: 'Programming', price: 20 },
    { title: 'Guitar Lessons', category: 'Music', price: 15 },
    { title: 'Resume Review', category: 'Career', price: 0 },
    { title: 'Web Development', category: 'Programming', price: 25 }
];

const filterButtons = document.querySelectorAll('.filter-btn');
const skillsContainer = document.getElementById('skills-container');

function displaySkills(skillsToDisplay) {
    skillsContainer.innerHTML = '';

    skillsToDisplay.forEach(skill => {
        const card = document.createElement('div');

        card.classList.add('skill-card');

        card.innerHTML = `
            <h3>${skill.title}</h3>
            <p>Category: ${skill.category}</p>
            <p>Price: $${skill.price}</p>
        `;

        skillsContainer.appendChild(card);
    });
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.dataset.category;

        const filteredSkills = filterSkillsByCategory(skills, category);

        displaySkills(filteredSkills);
    });
});

// Display all skills when the page first loads
displaySkills(skills);
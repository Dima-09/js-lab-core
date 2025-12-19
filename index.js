const skills = [
  { name: 'HTML', level: 'basic' },
  { name: 'CSS', level: 'basic' },
  { name: 'JavaScript', level: 'advanced' },
  { name: 'React', level: 'advanced' },
];

const ul = document.querySelector('.skills');
const filterBtn = document.querySelector('.filter-btn');
const themeBtn = document.querySelector('.theme-btn');
const counter = document.querySelector('.counter');
let isFiltered = false;

function renderSkills(list) {
  const fragment = document.createDocumentFragment();
  ul.textContent = '';
  list.forEach((skill) => {
    const li = document.createElement('li');
    li.textContent = `${skill.name} - ${skill.level}`;
    fragment.appendChild(li);
  });
  ul.appendChild(fragment);
}

filterBtn.addEventListener('click', () => {
  isFiltered = !isFiltered;
  if (isFiltered === false) {
    renderSkills(skills);
    return;
  }

  const newList = skills.filter((skill) => skill.level === 'advanced');
  renderSkills(newList);
});

document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', () => {
    counter.textContent = Number(counter.textContent) + 1;
  });
});

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
renderSkills(skills);

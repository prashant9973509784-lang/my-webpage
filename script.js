const youtube = 'https://www.youtube.com/@prashantsirlogicsystem5164';
const courses = [
  ['Computer Fundamentals','Hardware, software, operating systems and everyday computer use.'],
  ['Programming & Logic','Problem-solving, algorithms and programming through clear examples.'],
  ['Database & SQL','Databases, tables and practical SQL queries with focused practice.'],
  ['Boolean Algebra','Logic gates, Boolean expressions and digital fundamentals.'],
  ['Exam Preparation','Important concepts, practice questions and smart revision methods.'],
  ['Practical Learning','Connect theory with real computer tasks and lasting skills.']
];
document.querySelector('#courseGrid').innerHTML = courses.map((course,index) => `<article class="course"><span>${String(index+1).padStart(2,'0')}</span><h3>${course[0]}</h3><p>${course[1]}</p><a href="${youtube}" target="_blank" rel="noopener">Watch lessons →</a></article>`).join('');
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', open); });
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));
document.querySelector('#year').textContent = new Date().getFullYear();

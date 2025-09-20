fetch('http://localhost:3001/projects')
     .then(response => response.json())
     .then(data => {
       const projectsDiv = document.getElementById('projects');
       data.forEach(project => {
         const div = document.createElement('div');
         div.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>`;
         projectsDiv.appendChild(div);
       });
     })
     .catch(error => console.error('Error:', error));

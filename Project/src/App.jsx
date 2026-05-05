import { useState } from 'react';
import './app.css';
import ProjectForm from './components/ProjectForm';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';

function App() {
  // We put the 3 examples directly into the starting state
  const [projects, setProjects] = useState([
  { id: 1, name: "E-commerce Website", category: "Web Development", image: "https://picsum.photos/id/1/300/200" },
  { id: 2, name: "Mobile Banking App", category: "Mobile App", image: "https://picsum.photos/id/2/300/200" },
  { id: 3, name: "Restaurant Branding", category: "Design", image: "https://picsum.photos/id/3/300/200" }
]);
  
  const [search, setSearch] = useState("");

  function addProject(newProject) {
    setProjects([...projects, { ...newProject, id: Date.now() }]);
  }

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-wrapper">
      <header className="main-header">
        <h1>My Portfolio</h1>
        <p>Check out my work</p>
      </header>

      <div className="container">
        <SearchBar search={search} onSearch={setSearch} />
        <ProjectForm onAdd={addProject} />
        
        <h2 className="section-title">Projects ({filteredProjects.length})</h2>
        <ProjectList projects={filteredProjects} />
      </div>
    </div>
  );
}

export default App;
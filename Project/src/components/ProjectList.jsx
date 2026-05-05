function ProjectList({ projects }) {
  return (
    <div className="grid">
      {projects.length > 0 ? (
        projects.map((proj) => (
          <div key={proj.id} className="card">
            {/* Standardizing to proj.image to match your App.jsx state */}
            <img 
              src={proj.image || 'https://via.placeholder.com/300x200'} 
              alt={proj.name} 
            />
            <h3>{proj.name}</h3>
          </div>
        ))
      ) : (
        <p className="no-results">No projects found matching your search.</p>
      )}
    </div>
  );
}

export default ProjectList;
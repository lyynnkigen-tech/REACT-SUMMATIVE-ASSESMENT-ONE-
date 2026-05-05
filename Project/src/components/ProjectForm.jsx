import { useState } from 'react';

function ProjectForm({ onAdd }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !image) return; 
    onAdd({ name, image });
    setName("");
    setImage("");
  }

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <h3>Add New Project</h3>
      <input 
        placeholder="Project Name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        placeholder="Image URL (e.g. https://picsum.photos/200)" 
        value={image} 
        onChange={(e) => setImage(e.target.value)} 
      />
      <button type="submit">Upload to Portfolio</button>
    </form>
  );
}

export default ProjectForm;
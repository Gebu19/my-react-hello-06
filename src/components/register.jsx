import { useState } from 'react';

function Register() {
  
  const genderOptions = [
    { id: 'm', label: 'Male', value: 'male' },
    { id: 'f', label: 'Female', value: 'female' },
    { id: 'o', label: 'Other', value: 'other' }
  ];

  const hobbyOptions = [
    { id: 'mus', label: 'Music', value: 'music' },
    { id: 'mov', label: 'Movies', value: 'movies' },
    { id: 'pla', label: 'Plastic Model', value: 'plastic model' }
  ];

  const roleOptions = [
    { id: 'gen', label: 'General Staff', value: 'general staff' },
    { id: 'dev', label: 'Developer', value: 'developer' },
    { id: 'sys', label: 'System Analyst', value: 'system analyst' }
  ];

  
  const [formData, setFormData] = useState({
    username: '',
    firstname: '',
    lastname: '',
    gender: '', 
    role: 'general staff' 
  });

 
  const [hobbies, setHobbies] = useState([]);
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }
  function onHobbiesToggle(event){
    const targetValue = event.target.value;
    const isChecked = event.target.checked;

    if (!isChecked) {
      
      setHobbies((prev) => {
        return prev.filter((item) => {
          if (item === targetValue) return false;
          else return true;
        });
      });
    } else {
      
      setHobbies((prev) => {
        return [...prev, targetValue];
      });
    }
  }
  

  return (
    <div className="container" style={{ padding: '20px', fontFamily: 'Arial' }}>
     
      <div className="form-section">
        <p>
          <label>Username <br />
            <input 
              type="text" 
              name="username" 
              value={formData.username} 
              onChange={handleChange} 
            />
          </label>
        </p>
        
        <p>
          <label>Firstname <br />
            <input 
              type="text" 
              name="firstname" 
              value={formData.firstname} 
              onChange={handleChange} 
            />
          </label>
        </p>

        <p>
          <label>Lastname <br />
            <input 
              type="text" 
              name="lastname" 
              value={formData.lastname} 
              onChange={handleChange} 
            />
          </label>
        </p>

        <p>
          <strong>Gender</strong> <br />
          {genderOptions.map((option) => (
            <label key={option.id} style={{ display: 'block' }}>
              <input
                type="radio"
                name="gender"
                value={option.value}
                checked={formData.gender === option.value}
                onChange={handleChange}
              />
              {option.label}
            </label>
          ))}
        </p>

        <p>
          <strong>Hobbies</strong> <br />
          {hobbyOptions.map((option) => (
            <label key={option.id} style={{ display: 'block' }}>
              <input
                type="checkbox"
                value={option.value}
                onChange={onHobbiesToggle}
                
                checked={hobbies.includes(option.value)}
              />
              {option.label}
            </label>
          ))}
        </p>

        <p>
          <strong>Role</strong> <br />
          <select name="role" value={formData.role} onChange={handleChange}>
            {roleOptions.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </p>
      </div>

      <hr />

      
      <div className="display-section" style={{ marginTop: '20px' }}>
        <p>Username: <span style={{ color: 'red' }}>{formData.username}</span></p>
        <p>Firstname: <span style={{ color: 'red' }}>{formData.firstname.toUpperCase()}</span></p>
        <p>Lastname: <span style={{ color: 'red' }}>{formData.lastname.toUpperCase()}</span></p>
        <p>Gender: <span style={{ color: 'red' }}>{formData.gender}</span></p>
        <p>Hobbies: <span style={{ color: 'red' }}>{hobbies.join(', ')}</span></p>
        <p>Role: <span style={{ color: 'red' }}>{formData.role}</span></p>
      </div>
    </div>
  );
}

export default Register;
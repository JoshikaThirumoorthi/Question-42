import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const rules = [
    { id: 'length', text: 'Minimum 8 characters', regex: /.{8,}/ },
    { id: 'uppercase', text: 'At least one uppercase letter', regex: /[A-Z]/ },
    { id: 'numeric', text: 'At least one numeric value', regex: /[0-9]/ },
    { id: 'special', text: 'At least one special character', regex: /[^A-Za-z0-9]/ }
  ];

  const [validity, setValidity] = useState({
    length: false,
    uppercase: false,
    numeric: false,
    special: false
  });

  const [strength, setStrength] = useState(0);

  useEffect(() => {
    let passedCount = 0;
    const newValidity = { ...validity };

    rules.forEach(rule => {
      const isValid = rule.regex.test(password);
      newValidity[rule.id] = isValid;
      if (isValid) passedCount++;
    });

    setValidity(newValidity);
    setStrength(passedCount);
  }, [password]);

  const getStrengthLabel = () => {
    if (password.length === 0) return '';
    if (strength <= 2) return 'Weak';
    if (strength === 3) return 'Medium';
    if (strength === 4) return 'Strong';
    return '';
  };

  const getStrengthColor = () => {
    if (strength <= 2) return '#ff4d4f'; // Red
    if (strength === 3) return '#faad14'; // Yellow
    if (strength === 4) return '#10b981'; // Green
    return '#e2e8f0';
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Set a Password</h1>
        
        <div className="input-group">
          <div className="password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              className="password-input"
              placeholder="Type your password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            
          </div>
        </div>

        {password.length > 0 && (
          <div className="strength-section">
            <div className="strength-header">
              <span>Password Strength</span>
              <span className={`strength-label ${getStrengthLabel().toLowerCase()}`}>
                {getStrengthLabel()}
              </span>
            </div>
            
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill"
                style={{ 
                  width: `${(strength / 4) * 100}%`,
                  backgroundColor: getStrengthColor()
                }}
              ></div>
            </div>
          </div>
        )}

        <div className="checklist">
          {rules.map(rule => (
            <div 
              key={rule.id} 
              className={`checklist-item ${validity[rule.id] ? 'valid' : 'invalid'}`}
            >
              
              <span className="rule-text">{rule.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

import React, { useState } from 'react';

const Signin = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials)
            });
            const data = await response.json();

            if (response.ok) {
                alert("Login Successful: " + data.message);
                // You can redirect user here using useNavigate()
            } else {
                alert("Error: " + data.error);
            }
        } catch (err) {
            alert("Server error. Please try again later.");
        }
    };
    return (
        <div style={styles.container}>
            <style>{`
                .glass-card {
                    background: rgba(255, 255, 255, 0.15);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    padding: 50px 40px;
                    border-radius: 24px;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
                    width: 380px;
                    text-align: center;
                    color: white;
                }
                h2 { margin-bottom: 25px; font-weight: 600; letter-spacing: 1px; }
                .input-group { margin-bottom: 20px; text-align: left; }
                label { display: block; margin-bottom: 8px; font-size: 14px; opacity: 0.9; }
                input {
                    width: 100%;
                    padding: 12px;
                    border-radius: 10px;
                    border: none;
                    background: rgba(255, 255, 255, 0.9);
                    box-sizing: border-box;
                    outline: none;
                    font-size: 16px;
                }
                button {
                    width: 100%;
                    padding: 14px;
                    margin-top: 10px;
                    background: #4facfe;
                    background: linear-gradient(to right, #00f2fe 0%, #4facfe 100%);
                    color: white;
                    border: none;
                    border-radius: 10px;
                    cursor: pointer;
                    font-size: 16px;
                    font-weight: bold;
                    transition: transform 0.2s ease;
                }
                button:hover { transform: scale(1.02); }
                .toggle-text { margin-top: 20px; font-size: 14px; opacity: 0.8; }
                a { color: #00f2fe; text-decoration: none; font-weight: bold; }
            `}</style>
            <div className="glass-card">
                <h2>Welcome Back</h2>
                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <label>Email Address</label>
                        <input 
                            type="email" 
                            placeholder="mail@example.com" 
                            onChange={(e) => setCredentials({...credentials, email: e.target.value})} 
                            required 
                        /></div>
                    <div className="input-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••" 
                            onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
                            required 
                        /></div>
                    <button type="submit">Sign In</button>
                </form> <p className="toggle-text">
                    Don't have an account? <a href="/signup">Sign Up</a>
                </p> </div></div>
    );
};
const styles = {
    container: {
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(45deg, #0f2027, #203a43, #2c5364)', // Darker theme for Sign In
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }
};
export default Signin;
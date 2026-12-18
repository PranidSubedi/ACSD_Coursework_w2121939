import { useState } from "react";
import { useAuth } from "../components/AuthProvider";
import { useNavigate } from "react-router-dom";

export function Login () {
   const {handleLogin} = useAuth(); 
   const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

async function submit (e: React.SubmitEvent<HTMLFormElement>){
    e.preventDefault();
    const isLoggedIn = await handleLogin(email, password);
    if (isLoggedIn) {
        navigate ("/home");
    }
    else {
        alert("User not found");
    }
    
} 

  return <form onSubmit={submit}>
        <label htmlFor="email">
          Email
        </label>

        <input
          id="email"
          type="email"
          className="form-control mb-3"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">
          Password
        </label>

        <input
          id="password"
          type="password"
          className="form-control mb-3"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" >Submit</button>
  </form>;
}
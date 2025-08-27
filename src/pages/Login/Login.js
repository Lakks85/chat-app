import React, { Children, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";

const Login = () => {
  const [err, setErr] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target[0].value;
    const password = e.target[1].value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setErr(true);
    }
  };
  return (
    <div className="f-register">
      <div className="f-wrapper">
        <span className="logo"> Lakks Chat</span>
        <span className="title">Register</span>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your name" />
          <input type="password" placeholder="Password" />

          <button>Sign In</button>
          {err && <span className="f-wrong">Something went wrong</span>}
        </form>
        <p>
          You don't have an account?<Link to="/register">Register </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

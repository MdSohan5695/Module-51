// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';
// import { auth } from '../../firebase.init';

const Register = () => {

  const {createUser} = use(AuthContext);
  const navigate = useNavigate();
  


    const handleRegister = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(name,email,password);

        // Create User
        // createUserWithEmailAndPassword(auth,email,password)
        // .then((result) => {
        //   console.log(result);
        // })
        // .catch((error) => {
        //   console.log(error);
        // })

        createUser(email,password)

        .then((result) => {
          console.log(result);
          navigate("/")
        })
        .catch((error) => {
          console.log(error);
        })
    }
    return (
          <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl mt-15">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center">Register now!</h1>
        <form onSubmit={handleRegister} className="fieldset">
          <label className="label">Name</label>
          <input type="text" className="input" name='name' placeholder="Name" />
          <label className="label">Email</label>
          <input type="email" className="input" name='email' placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" name='password' placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </form>
        <h1>You have an already an account? please <Link to="/login" className='text-blue-400 underline'>Login</Link> </h1>
      </div>
    </div>
    );
};

export default Register;
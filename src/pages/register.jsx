function Register() {
  return (
    <div>
      <div className="Register">
        <h1>Register</h1>
      </div>
      <div className="register-form">
        <form onSubmit={() => alert("submittion complete")}>
          <label>Name</label>
          <input type="name" placeholder="Name" required></input>
          <label>Email Address</label>
          <input type="email" placeholder="Email" required></input>
          <label>Password</label>
          <input type="password" placeholder="password" required></input>
          <button>register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;

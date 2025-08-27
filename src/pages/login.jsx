function Login() {
  return (
    <div>
      <div>
        <h1 className="Login">Login</h1>
      </div>
      <div className="Form">
        <form>
          <label>Username</label>
          <input type="name" placeholder="username" required></input>
          <label>Password</label>
          <input type="password" placeholder="password" required></input>
          <button>Log in</button>
        </form>
      </div>
    </div>
  );
}
export default Login;

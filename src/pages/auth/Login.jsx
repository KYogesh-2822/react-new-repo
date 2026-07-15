import { Link } from 'react-router'

function Login() {
  return (
    <div className="auth-container">
      <h1>Login Page</h1>
      <p>Please enter your credentials to log in.</p>

      <form>
        <div>
          <label>Email</label>
          <input type="email" name="email" />
        </div>

        <div>
          <label>Password</label>
          <input type="password" name="password" />
        </div>

        <button type="submit">Login</button>
      </form>

      <p>
        Do not have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  )
}

export default Login
import { Link } from 'react-router'

function Register() {
  return (
    <div className="auth-container">
      <h1>Register</h1>

      <form>
        <div>
          <label>Name</label>
          <input type="text" name="name" />
        </div>

        <div>
          <label>Email</label>
          <input type="email" name="email" />
        </div>

        <div>
          <label>Password</label>
          <input type="password" name="password" />
        </div>

        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            name="password_confirmation"
          />
        </div>

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

export default Register
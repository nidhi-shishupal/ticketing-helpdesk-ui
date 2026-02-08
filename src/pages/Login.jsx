import "./App.css";

export default function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Ticketing Helpdesk</h2>
        <p className="subtitle">Sign in to continue</p>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button>Login</button>
      </div>
    </div>
  );
}

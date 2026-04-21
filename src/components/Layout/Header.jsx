function Header() {
  return (
    <header style={{ padding: "10px", background: "#333", color: "#fff" }}>
      <h2>HustleHub KE</h2> 
      <nav>
        <a href="#">Home</a> | <a href="#">Posts</a> | <a href="#">Profile</a>
      </nav>
      <button>Login</button>
    </header>
  );
}

export default Header;
// Header component: shows the page title and nav links at the top
// It gets the title from App.jsx as a prop.
function Header({ title }) {
  return (
    <header className="site-header">
      {/* Show the title prop inside an h1. The {} let us put a Javascript value into the HTML*/}
      <h1>{title}</h1>

      {/* Navigation bar with three links. href="#" means they don't go anywhere yet */}
      <nav>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Products</a></li>
          <li><a href="#">About</a></li>
        </ul>
      </nav>
    </header>
  );
}

// Export Header so App.jsx can import and use it 
export default Header;
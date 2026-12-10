// Import the components and the CSS this file uses
// Bring in the other files so we can use them here 
import Header from './components/Header.jsx'
import './App.css'; // Import the stylesheet
import ProductCard from './components/ProductCard.jsx'
import ProductList from './components/ProductList.jsx'
import ProductStats from './components/ProductStats.jsx'

// Sample data taken from product API https://dummyjson.com/products— used in Tasks 1–5
const PRODUCTS = [
  { id: 1, title: 'Essence Mascara Lash Princess', category: 'beauty', stock: 5, availabilityStatus: 'In Stock' },
  { id: 2, title: 'Eyeshadow Palette with Mirror', category: 'beauty', stock: 34, availabilityStatus: 'In Stock' },
  { id: 3, title: 'Powder Canister', category: 'beauty', stock: 89, availabilityStatus: 'In Stock' },
  { id: 4, title: 'Red Lipstick', category: 'beauty', stock: 91, availabilityStatus: 'In Stock' },
  { id: 5, title: 'Calvin Klein CK One', category: 'fragrances', stock: 29, availabilityStatus: 'Low Stock' },
  { id: 6, title: 'Chanel Coco Noir Eau De', category: 'fragrances', stock: 58, availabilityStatus: 'Low Stock' },
];

// App component: the main component that puts all the other components together
// This is the whole page
function App() {
  // .filter() keeps only the products where category is 'beauty'
  // Make a new list with just the beauty products
  const beautyProducts = PRODUCTS.filter(product => product.category === 'beauty');
  // .slice() makes a copy first so .sort() doesn't change the original PRODUCTS array
  // Make a copy of the products and sort it A to Z by title
  const sortedProducts = PRODUCTS.slice().sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="app">
      {/* Each component gets its data through props, e.g. products={PRODUCTS} */}
      {/* Show the header, then stats boxes, then the list of all products */}
      <Header title="Product Directory" />
      <ProductStats products={PRODUCTS} />
      <ProductList products={PRODUCTS} />
      {/* Exercise 5: a second ProductList that only gets the beauty products */}
      {/* Show a heading, then only the beauty products underneath */}
      <h2>Beauty Products</h2>
      <ProductList products={beautyProducts} />
      {/* Extension 1: a third list using sortedProducts*/}
      {/* Show all the products again, but in A to Z order */}
      <h2>Products A–Z</h2>
      <ProductList products={sortedProducts} />
      {/*
        Warm-up: Header is already imported above.
        Once you complete Header.jsx, render it here:
          <Header title="Product Directory" />

        Task 1: render a single <ProductCard /> with hardcoded props to test it.

        Task 3: replace the single card with <ProductList products={PRODUCTS} />

        Task 4: render <ProductStats products={PRODUCTS} /> above the list.

        Task 5: add an <h2>Beauty Products</h2> heading and
                    <ProductList products={beautyProducts} /> below the main list.
      */}
    </div>
  );
}

// Export App so main.jsx can show it on the page
// Share this component so other files can use it
export default App;

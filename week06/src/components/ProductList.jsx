// Import the ProductCard component
// Bring in ProductCard so we can use it in this file 
import ProductCard from './ProductCard.jsx'

// ProductList component: receives the products array from App.jsx as a prop
// This component shows a list of product cards
function ProductList({ products }) {
  // Early return: if products.length is 0, return an empty-state message instead of the list
  // If there are no products, show "No products found." so the user knows it's empty, not broken
  if (products.length === 0) {
    return <p className="empty-message">No products found.</p>;
  }
  return (
    <div className="product-list">
      {/* .map() loops over the products array and returns a ProductCard for each one, with key={product.id} */}
      {/* Go through every product and make a card for it. The key is a unique ID so React can tell the cards apart */}
      {products.map(product => (
        <ProductCard
          key={product.id}
          title={product.title}
          category={product.category}
          stock={product.stock}
          availabilityStatus={product.availabilityStatus}
        />
      ))}
    </div>
  );
}

// Export ProductList so App.jsx can import and use it
// Share this component so other files can use it
export default ProductList;

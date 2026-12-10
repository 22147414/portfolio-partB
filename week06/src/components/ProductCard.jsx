// This component makes one product card.
// It gets the product's detail (name, type, stock) from ProductList.
// Beauty cards get a green border and fragrance cards get a grey one.
function ProductCard({ title, category, stock, availabilityStatus }) {
  return (
    <div className={`product-card ${category === 'beauty' ? 'beauty' : 'fragrances'}`}>

      {/* Show the product name and how many are left*/}
      <h3>{title}</h3>

      <span className="stock">{stock}</span>

      {/* Ternary (? :) picks one of the badges: Beauty or Fragrances */}
      {/* If the product is beauty, show a Beauty badge. If not, show a Fragrances badge */}
      {category === 'beauty'
        ? <span className="badge beauty">Beauty</span>
        : <span className="badge fragrances">Fragrances</span>}

      {/* && only shows the Low Stock badge when the status is 'Low Stock', otherwise nothing */}
      {/* Only show a "Low Stock" badge if the product is low in stock. If not, show nothing */}
      {availabilityStatus === 'Low Stock' && <span className="badge lowstock">Low Stock</span>}

    </div>
  );
}

// Export ProductCard so ProductList can use it 
// Share this component so other files can use it
export default ProductCard;

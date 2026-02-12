import "./ProductCard.css";
import Button from "./Button";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="price">{product.price} ₮</p>
        <Button
          text="Сагсанд хийх"
          onClick={() => alert(`${product.name} сагслагдлаа!`)}
        />
      </div>
    </div>
  );
};

export default ProductCard;

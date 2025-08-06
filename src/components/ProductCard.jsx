import React from 'react';
import { Card, Button } from 'react-bootstrap';

const ProductCard = ({ product }) => {
  return (
    <Card className="m-3" style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{product.Name}</Card.Title>
        <Card.Text><strong>Price:</strong> Rs {product.Price}</Card.Text>
        <Card.Text>{product.Description}</Card.Text>
      </Card.Body>
      <Card.Img variant="bottom" src={product.Image} alt={product.Name} />
      <Card.Body>
        <Button variant="primary">Buy Now</Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;

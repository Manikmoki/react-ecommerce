import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

export default function ProductList() {

  const [items, setItems] = useState([]);

useEffect(() => {
//   fetch("https://developerapis.vercel.app/api/products/prod-101")
  fetch("https://developerapis.vercel.app/api/products")
    .then(res => res.json())
    .then(data => {
      console.log("FULL DATA:", data);
      console.log("FIRST PRODUCT:", data[0]); // check first item
      setItems(data);
    })
    .catch(err => console.log(err));
}, []);


  return (
    <div>
      <h1>Product List</h1>

      <section className='max-w-6xl mx-auto flex flex-wrap bg-black/20 gap-5 justify-center p-5'>

        {items.map((item) => (
          <Card key={item.id} style={{ width: '18rem' }}>

            <Card.Img variant="top"  src={`https://developerapis.vercel.app${item.image}`}  />

            <Card.Body>
              <Card.Title>{item.title}</Card.Title>

              <Card.Text>
                ID: {item.id}
              </Card.Text>

              <Button variant="primary">View</Button>
            </Card.Body>

          </Card>
        ))}

      </section>
    </div>
  )
}

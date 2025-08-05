import React from "react";
import Card from "./Card";

const CardGroups = () => {
  const cards = [ 
    {
      title: "Café",
      description: "Vas a necesitar mucho café",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/45/A_small_cup_of_coffee.JPG", 
      buttonText: "Cómpralo" 
    },
    {
      title: "Terapia",
      description: "Vas a necesitar mucha terapia",
      imageUrl: "https://cdn.prod.website-files.com/6165ed3d14364c72a597fe4e/63f83f3ca582987dfdafb975_Imagen%20hablando.webp", 
      buttonText: "Consíguela acá" 
    },
    {
      title: "ChatGPT",
      description: "Tu mejor amigo",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ef/ChatGPT-Logo.svg", 
      buttonText: "Contáctalo" 
    },
    {
      title: "Paciencia",
      description: "A meditar",
      imageUrl: "https://viajestransformacionales.com/wp-content/uploads/2021/04/meditate2.jpg", 
      buttonText: "Esto sí que no se compra" 
    }
  ];

  return (
    <div className="container">
      <div className="row">
        {cards.map((card, index) => (
          <div className="col-md-3" key={index}>
            <Card 
              title={card.title}
              description={card.description}
              imageUrl={card.imageUrl}
              buttonText={card.buttonText}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardGroups;
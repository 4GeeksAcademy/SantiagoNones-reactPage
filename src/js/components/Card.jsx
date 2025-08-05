import React from "react"

const Card = (props) => {
  return (
    <div className="card h-100">
        <div style={{ width: '100%', aspectRatio: '1 / 1', overflow: 'hidden' }}>
            <img 
            className="card-img-top" 
            src={props.imageUrl} 
            alt={props.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
        </div>

        <div className="card-body d-flex flex-column justify-content-between">
            <hr className="text-secondary my-3" />
            
            <div>
                <h5 className="card-title">{props.title}</h5>
                <p className="card-text">{props.description}</p>
            </div>

            <hr className="text-secondary my-3" />

            <div className="d-flex justify-content-center">
                <a href="#" className="btn btn-dark">{props.buttonText}</a>
            </div>
        </div>
    </div>
  );
}

    export default Card; 
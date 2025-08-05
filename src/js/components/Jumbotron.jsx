import React from "react"

const Jumbotron = () => {
    return (
        <div className="p-5 mb-4 bg-light rounded-3">
            <div className="container py-5">
                <h1 className="display-4">Guía para un programador</h1>
                <p className="lead">Aprende a programar y no mueras en el intento. Descubre los secretos mejor guardados, los hábitos, las mejores técnicas y los trucos requeridos para convertirte en un programador. Muchos lo han logrado y tu podrías ser el siguiente.</p>
                <hr className="my-4" />
                <p>No lo pienses más y contrata nuestros servicios</p>
                <a className="btn btn-dark btn-lg" href="#" role="button">Learn more</a>
            </div>
        </div>
    )
}

export default Jumbotron; 
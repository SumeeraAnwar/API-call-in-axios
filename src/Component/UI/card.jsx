export const Card = ({ movieData }) => {
  const {Poster, imdbID} = movieData;
    return (
    <>
    
      <li className="hero-container">
        <div className="main-container">
          <div className="poster-container">
            <img src={Poster} alt={imdbID} className="Poster" />
          </div>
          <div className="ticket-container">
            <div className="ticket-content">
              <a href={`/movie/${imdbID}`}>
                <button className="ticket-buy-btn">Watch Now</button>
              </a>
            </div>
          </div>
        </div>
      </li>
    </>
  );
};

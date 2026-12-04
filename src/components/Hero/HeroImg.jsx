import profilePhoto from "../../assets/img/profile.jpg";

function HeroImg() {
  return (
    <div className="col-lg-5 mx-auto col-md-5 text-center align-items-center">
      <div className="center-container">
        <img
          src={profilePhoto}
          alt="Portrait of Thoeun Sokheng"
          className="img-fluid"
          id="hero-img"
        />
      </div>
    </div>
  );
}

export default HeroImg;
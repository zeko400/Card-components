import profilePic from "./assets/profile.png"

function Card() {
    return (
        <div className="card">
            <img className="card-image" src={profilePic} alt="Profile picture" ></img>
            <h2 className="card-title" >(:Zeko</h2>
            <p className="card-text" >I create Websites and play video games</p>
            </div>
    );

}

export default Card
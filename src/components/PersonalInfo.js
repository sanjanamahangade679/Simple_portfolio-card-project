// components/PersonalInfo.js

function PersonalInfo(){

    const name = "Alex Johnson";
    const role = "FrontEnd Developer";
    const location = "Sans Frassisco";
    const email = "alex@example.com";

    return(
        <div className="personal-info">
            <h2 className="name">{name}</h2>
            <p className="role">{role}</p>
            <p className="location">{location}</p>
            <p className="email">{email}</p>
        </div>
    );

}

export default PersonalInfo;
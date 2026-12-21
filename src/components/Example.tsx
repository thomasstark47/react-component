import { useState, useRef } from "react";
import "../App.css";

const hobbies = [
  {
    value: "music",
    name: "Music",
  },
  {
    value: "movie",
    name: "Movies",
  },
  {
    value: "plastic-model",
    name: "Plastic Model",
  },
];

function Register() {
  const [firstname, setFirstname] = useState<string>("");
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);
  const hobbiesRef = useRef<(HTMLInputElement | null)[]>([]);

  const onFirstnameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFirstname(event.target.value);
  };

  const displayHobbies = () => {
    return hobbies.map((hobby, index) => {
      return (
        <div key={hobby.value} style={{ textAlign: "start" }}>
          <input
            style={{ marginRight: "20px" }}
            type="checkbox"
            id={`hobby-${index}`}
            name="hobby"
            value={hobby.value}
            ref={(el) => {
              hobbiesRef.current[index] = el;
            }}
          />
          {hobby.name}
        </div>
      );
    });
  };

  const onSubmit = () => {
    const checked = hobbiesRef.current.filter(
      (hobby): hobby is HTMLInputElement => hobby !== null && hobby.checked
    );
    setSelectedHobbies(checked.map((hobby) => hobby.value));
  };

  return (
    <div>
      <h1>Registration Page</h1>
      <hr />
      <div className="input-form">
        <div style={{ display: "flex" }}>
          <label>First Name</label>
          <input
            type="text"
            id="firstname"
            value={firstname}
            onChange={onFirstnameChange}
          />
        </div>
        <div style={{ display: "flex" }}>
          <label>Hobbies</label>
          <div>{displayHobbies()}</div>
        </div>
      </div>
      <input type="submit" value="Submit" onClick={onSubmit} />
      <hr style={{ marginTop: "50px" }} />
      <div>
        <div style={{ display: "flex" }}>
          <span style={{ marginRight: "50px" }}>First Name</span>
          <span>{firstname}</span>
        </div>
        <div style={{ display: "flex" }}>
          <span style={{ marginRight: "50px" }}>Hobbies</span>
          <span>{selectedHobbies.toString()}</span>
        </div>
      </div>
    </div>
  );
}

export default Register;
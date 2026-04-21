import React, { useState } from "react";

function RegistrationForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Name required";

    if (!form.email.includes("@")) err.email = "Invalid email";

    if (form.password.length < 6)
      err.password = "Min 6 characters";

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);

    if (Object.keys(err).length === 0) {
      setSuccess(true);
    }
  };

  const isValid =
    form.name &&
    form.email &&
    form.password &&
    Object.keys(validate()).length === 0;

  // 🎨 STYLES
  const container = {
    width: "350px",
    margin: "80px auto",
    padding: "25px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, #1f1c2c, #928DAB)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    color: "white",
    textAlign: "center",
    fontFamily: "Arial"
  };

  const input = {
    width: "90%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "10px",
    border: "none",
    outline: "none"
  };

  const error = {
    color: "#ff6b6b",
    fontSize: "12px",
    margin: "0"
  };

  const button = {
    width: "95%",
    padding: "10px",
    marginTop: "15px",
    borderRadius: "25px",
    border: "none",
    cursor: "pointer",
    background: isValid ? "#00c9ff" : "gray",
    color: "white",
    fontWeight: "bold"
  };

  const successStyle = {
    color: "#00ff9d",
    fontSize: "18px",
    fontWeight: "bold"
  };

  return (
    <div style={container}>

      <h2> Register Form</h2>

      {success ? (
        <div style={successStyle}>✅ Success!</div>
      ) : (
        <form onSubmit={handleSubmit}>

          <input
            style={input}
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />
          <p style={error}>{errors.name}</p>

          <input
            style={input}
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <p style={error}>{errors.email}</p>

          <input
            style={input}
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <p style={error}>{errors.password}</p>

          <button
            style={button}
            disabled={!isValid}
          >
            Submit
          </button>

        </form>
      )}
    </div>
  );
}

export default RegistrationForm;
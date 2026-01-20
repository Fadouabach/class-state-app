import React, { Component } from "react";

class App extends Component {
  constructor() {
    super();
    this.state = {
      Person: {
        fullName: "Fadoua Bash",
        bio: "Web developer student",
        imgSrc: "https://th.bing.com/th/id/OIP.y2sPTgMnQQMMvw-WOt2e9wHaEK?w=303&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
        profession: "Frontend Developer"
      },
      shows: false,
      time: 0
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({ time: this.state.time + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows, time } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial, sans-serif" }}>
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
            marginBottom: "20px"
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div
            style={{
              display: "inline-block",
              padding: "20px",
              border: "2px solid #ddd",
              borderRadius: "12px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              textAlign: "center",
              maxWidth: "300px"
            }}
          >
            <img
              src={Person.imgSrc}
              alt="person"
              style={{ width: "150px", height: "150px", borderRadius: "50%", marginBottom: "15px" }}
            />
            <h2>{Person.fullName}</h2>
            <p>{Person.bio}</p>
            <p><strong>{Person.profession}</strong></p>
          </div>
        )}

        <p style={{ marginTop: "20px", fontSize: "16px" }}>
          Time since mounted: {time} seconds
        </p>
      </div>
    );
  }
}

export default App;

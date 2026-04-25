import { useEffect, useState } from "react";
import "./App.css";
import { Card } from "antd";

function App() {
  const [loading, setLoading] = useState(false);
  const [resim, setResim] = useState([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    fetchImages();
  }, [page]);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.unsplash.com/photos/random?client_id=iVtdWqnfnyEdGX_hAhpiqqmxYZV3d0oH-9spZVsQoIE&count=10`
      );
      const data = await response.json();
      console.log(data);
      setResim((oldPhotos) => {
        return [...oldPhotos, ...data];
      });
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const event = window.addEventListener("scroll", () => {
      if (
        (!loading && window.innerHeight + window.scrollY) >=
        document.body.scrollHeight - 20
      ) {
        setPage((oldPage) => {
          return oldPage + 1;
        });
      }
    });

    return () => window.removeEventListener("scroll", event);
  }, []);
  const [isOpen, setIsOpen] = useState(false);
  const scriptfunction = () => {
    setIsOpen(!isOpen);
  };

  return (
    <body>
      <main>
        <script src="App1.js"> </script>
      </main>
      <div>
        <div className="headerdiv1">
          <div className="headerdiv2">
            <header className="tumlilerindiv">
              <div className="lis1s">
              <li className="lis1">
                <img
                  className="logo"
                  src="https://www.farplas.com/wp-content/uploads/2021/10/10.png"
                  alt="logo"
                />
                <input
                  className="searchbar" 
                  placeholder="  🔎     Search High Resolution Photos"
                  ></input>
              </li>
                <li className="lis1">
                  <a className="upperas" href="https://unsplash.com/advertise">
                    Advertise
                  </a>
                </li>
                <li className="lis1">
                  <a className="upperas" href="https://unsplash.com/advertise">
                    Blog
                  </a>
                </li>
                <li className="lis1">
                  <a className="upperas" href="https://unsplash.com/plus">
                    References
                  </a>
                </li>
                <li className="lis1">
                  <div className="fourbutton">
                    <button className="submit">
                      <a href="#calendar"> </a> Submit a Photo{" "}
                    </button>
                    <button className="notifications">
                      <img
                        src={require("./bell.jpg")}
                        alt="bell"
                        className="notificationsimage"
                      />
                    </button>
                    <button className="viewprofile">
                      {" "}
                      <img
                        src={require("./extra-large.avif")}
                        className="profilephoto"
                        alt="profileshow"
                      />
                    </button>
                    <div
                      id="popover-secondary-menu"
                      data-test="SecondaryMenu-Wrapper"
                    ></div>
                    <div
                      className={`dropdownall ${isOpen ? "show" : ""}`}
                      id="dropdownall"
                    >
                      <button
                        className="buton"
                        id="buton"
                        onClick={scriptfunction}
                      >
                        <svg
                          width={24}
                          height={24}
                          viewBox="0 0 24 24"
                          version="1.1"
                          aria-expanded="false"
                          aria-hidden="false"
                        >
                          <desc>Navigation Menu</desc>
                          <path d="M3 16h18v2H3v-2ZM3 6v2h18V6H3Zm0 7h18v-2H3v2Z"></path>
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="onlydropdown">
                          <div
                            className="onlydropdown1stcolumng"
                            id="onlydropdow"
                          >
                            <div className="onyldropdown1stcolumn2nd">
                              <a href="#move" className="sub-mmenu">
                                {" "}
                                <p> Community </p>
                                <span> </span>
                              </a>
                              <a href="#create" className="sub-mmenu">
                                {" "}
                                <p> Company </p>
                                <span> </span>
                              </a>
                              <a href="#draft" className="sub-mmenu">
                                {" "}
                                <p> Product </p>
                                <span> </span>
                              </a>
                            </div>
                            <div className="onlydropdown2ndcolumng">
                              <a href="#profile" className="sub-mmenu">
                                {" "}
                                <p> About</p>
                                <span> </span>
                              </a>
                              <a href="#notification" className="sub-mmenu">
                                {" "}
                                <p> Developers API</p>
                                <span> </span>
                              </a>
                              <a href="#something" className="sub-mmenu">
                                {" "}
                                <p> Something </p> <span></span>{" "}
                              </a>
                              <a href="#something" className="sub-mmenu">
                                {" "}
                                <p> Something </p> <span></span>{" "}
                              </a>
                              <a href="#something" className="sub-mmenu">
                                {" "}
                                <p> Something </p> <span></span>{" "}
                              </a>
                              <a href="#something" className="sub-mmenu">
                                {" "}
                                <p> Something </p> <span></span>{" "}
                              </a>
                              <a href="#something" className="sub-mmenu">
                                {" "}
                                <p> Something </p> <span></span>{" "}
                              </a>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div role="menu" tabIndex={-1}>
                    <div className="jla">
                      <div className="jla1">
                        <div className="dznkz"></div>
                        <div className="oxn2j"></div>
                      </div>
                    </div>
                  </div>
                </li>
              </div>
              <div>
                <div className="lis"></div>
                <br />
                <br />
                <li className="lis" aria-current="page">
                  <a
                    className="headeralari"
                    href="https://unsplash.com/t/greener-cities"
                  >
                    Greener Cities{" "}
                  </a>
                </li>
                <li className="lis">
                  <a
                    className="headeralari"
                    href="https://unsplash.com/t/wallpapers"
                  >
                    Wallpapers{" "}
                  </a>
                </li>
                <li className="lis">
                  <a
                    className="headeralari"
                    href="https://unsplash.com/t/3d-renders"
                  >
                    3D Renders{" "}
                  </a>
                </li>
                <li className="lis">
                  <a
                    className="headeralari"
                    href="https://unsplash.com/t/Nature"
                  >
                    Nature{" "}
                  </a>
                </li>
                <li className="lis">
                  <a
                    className="headeralari"
                    href="https://unsplash.com/t/Travel"
                  >
                    Travel{" "}
                  </a>
                </li>
                <li className="lis">
                  <a
                    className="headeralari"
                    href="https://unsplash.com/t//Architecture & Interiours"
                  >
                    Acrhitecture & Interiours{" "}
                  </a>
                </li>
                <li className="lis">
                  <a
                    className="headeralari"
                    href="https://unsplash.com/t/Street Photography"
                  >
                    Street Photography{" "}
                  </a>
                </li>
                <li className="lis">
                  <a
                    className="headeralari"
                    href="https://unsplash.com/t/Textures"
                  >
                    Textures{" "}
                  </a>
                </li>

                <img
                  className="Mainimg"
                  src={require("./eight.jpg")}
                  alt="mainimg"
                />
              </div>
            </header>
          </div>
        </div>
        <div className="App">
          <div className="loader">
            {resim.map((image, index) => (
              <div key={index} className="column">
                <Card
                  cover={
                    <img
                      className="img"
                      src={image.urls.raw}
                      alt="nothing"
                      loading="lazy"
                    />
                  }
                />
              </div>
            ))}
          </div>
          <div className="LK">
            <script></script>
            Loading...
            <div className="lds-ripple">
              <div></div>
              <div></div>
            </div>
          </div>

          <header className="App-header"></header>
        </div>
      </div>
    </body>
  );
}
export default App;

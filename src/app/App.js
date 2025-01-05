import * as React from "react";
import { Routes, Route, Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedinIn, faGithub, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons';
import logo from '../images/logo.png';
import wave from '../images/wave.png';

import "./App.css";


// Images
import shinaamachi_station from '../images/shinaamachi_station.jpg';
import hakone_in_rain from '../images/hakone_in_rain.jpg';
import bicycle_1 from '../images/bicycle_1.jpg';
import pink_clouds from '../images/pink_clouds.jpg'
import osaka_alley from '../images/osaka_alley.jpg'
import tokyo_night_roads from '../images/tokyo_night_roads.jpg'
import tokyo_tower from '../images/tokyo_tower.jpg'
import shibuya_crossing from '../images/shibuya_crossing.jpg'

// hori images
import shack from '../images/kid_father.jpg'

function App() {
  return (
    <div className="App">
      <div className="Header">
        <img src={logo} alt="Logo" height={30} width={20} style={{'opacity': '0.7'}}/>
        <div className="Header-socials">
          <a href='https://linkedin.com/in/zigao'><FontAwesomeIcon className="Social-link" icon={faLinkedinIn} size="md" style={{'marginLeft': '0px'}}/></a>
          <a href='https://github.com/l1ghtspeed'><FontAwesomeIcon className="Social-link" icon={faGithub} size="md"/></a>
          <a href='https://twitter.com/zi_gaoo'><FontAwesomeIcon className="Social-link" icon={faTwitter} size="md"/></a>
          <a href='https://instagram.com/zi_gaoo'><FontAwesomeIcon className="Social-link" icon={faInstagram} size="md" style={{'marginRight': '0px'}}/></a>
        </div>
      </div>
      <div className="Body">
        <div className="Col-left">
          <div className="Row">
            <h1>Hello </h1>
           <img src={wave} alt="Hello" className="wave" style={{ 'paddingTop': '10px', 'paddingLeft': '10px', 'opacity': '0.7'}} />
          </div>
          <p>
            I'm Zi. I like to take photos and write code. Some of my work is below.
            <br/>
            Click here for my resume. Click here to contact.
          </p>
        </div>
      </div>
      <div className="Navbar">
        <Link className="Subtitle" to="photography">Photography</Link>
        <Link className="Subtitle" to="techblog">Tech Blog</Link>
      </div>
      <Routes>
        <Route path="/" element={<Photography />} />
        <Route path="photography" element={<Photography />} />
        <Route path="techblog" element={<TechBlog />} />
        <Route path='*' exact={true} element={<NotFound />} />
      </Routes>
    </div>
  );
}

function Photography() {
  return (
    <div className="photogrid">
      <div className="verticalwrapper">
        <img src={hakone_in_rain} className="verticalPhoto"/>
      </div>
      <div className="horizontalwrapper">
        <img src={shack} className="horizontalPhoto"/>
      </div>
      <div className="verticalwrapper">
        <img src={bicycle_1} className="verticalPhoto"/>
      </div>
      <div className="verticalwrapper">
        <img src={pink_clouds} className="verticalPhoto"/>
      </div>
      <div className="verticalwrapper">
        <img src={shinaamachi_station} className="verticalPhoto"/>
      </div>
      <div className="verticalwrapper">
        <img src={osaka_alley} className="verticalPhoto"/>
      </div>
      <div className="verticalwrapper">
        <img src={tokyo_tower} className="verticalPhoto"/>
      </div>
      <div className="verticalwrapper">
        <img src={tokyo_night_roads} className="verticalPhoto"/>
      </div>
      <div className="verticalwrapper">
        <img src={shibuya_crossing} className="verticalPhoto"/>
      </div>
      <div className="horizontalwrapper">
        <img src={shack} className="horizontalPhoto"/>
      </div>
      <div className="horizontalwrapper">
        <img src={shack} className="horizontalPhoto"/>
      </div>
    </div>
  );
}

function TechBlog() {
  return (
    <div className="Content-column" >
      <h2>startup content coming soon!</h2>m
    </div>
  );
}

function NotFound() {
  return (
    <div className="Content-column">
      <h2>not found</h2>
    </div>
  );
}


export default App;
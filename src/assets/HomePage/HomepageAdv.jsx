import React from 'react';
import AdvSlider from './AdvSlider.jsx';
import MainAdv from './MainAdv.js';


const title = {
    textAlign : 'left',
    margin: '20px',
    marginBottom : '30px',
    fontWeight : '800'

}

const HomepageAdv = (props) => {
  return (
    <div>
        <div style={title}>
                <h3>{props.title}</h3>
            </div>
      <AdvSlider advertisements={props.file}/>
    </div>
  )
}

export default HomepageAdv;

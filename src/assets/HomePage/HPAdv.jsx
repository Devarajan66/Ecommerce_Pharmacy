import React from 'react';
import MainAdv from './MainAdv.js';
import HomepageAdv from './HomepageAdv.jsx';

function insertFile(file1){
    return (
        <HomepageAdv
        title = {file1.title}
        file = {file1.obj}
        />
    )

}

const HPAdv = () => {
  return (
    <div>
      {MainAdv.map(insertFile)}
    </div>
  )
}

export default HPAdv;

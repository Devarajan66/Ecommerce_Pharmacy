import React from 'react';
import Cards from './Cards.jsx';
import cardiac_pic from './images/cardsPic/cardio_1.jpg';
import diabetic_pic from './images/cardsPic/diabetic.jpg';
import immunity_pic from './images/cardsPic/immunity.jpg';
import oral_pic from './images/cardsPic/oral.jpg';
import pain_relief_pic from './images/cardsPic/pain_relief.jpg';
import respiratory_pic from './images/cardsPic/respiratory.jpg';
import sexual_health_pic from './images/cardsPic/sexual_health.jpg';
import stomach_pic from './images/cardsPic/stomach.jpg';

const cusStyle = {
    display: 'grid',
    GridTemplateColumns:' 1fr 1fr 1fr 1fr',
    gap: '20px',
    border: '1px solid #e7e7e5',
    borderRadius: '12px',
    padding : '10px'
}

const hStyle={
    padding: '10px',
    gridColumn: 'span 4',
    textAlign: 'left',
    height: '60px',
    fontFamily: '"Concert One", sans-serif',
    fontWeight:'200'
}
const HomePageCards = () => {
    return(
        <div style={cusStyle}>
            <h3 style={hStyle}>Browse By Health Conditions</h3>
                <Cards img={cardiac_pic} alter="img1" content="Cardiac Care" />
                <Cards img={diabetic_pic} alter="img1" content="Diabetic Care" />
                <Cards img={immunity_pic} alter="img1" content="Cold & Immunity" />
                <Cards img={oral_pic} alter="img1" content="Oral Care" />
                <Cards img={pain_relief_pic} alter="img1" content="Pain Relief" />
                <Cards img={respiratory_pic} alter="img1" content="Respiratory" />
                <Cards img={sexual_health_pic} alter="img1" content="Sexual Health" />
                <Cards img={stomach_pic} alter="img1" content="Stomach Care" />
        </div>
    );
};
export default HomePageCards;
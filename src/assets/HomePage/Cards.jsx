import React from 'react';

const dec = {
    height : '90px',
    width : '250px',
    display : 'grid',
    gridTemplateColumns : '1fr 2fr',
    borderRadius:'12px',
    border:'1px solid #e7e7e5',
    cursor : 'pointer',
    padding:'10px'

}
const imgSize = {
    height : '44px',
    width : '55px',
    span: 1,
    borderRadius:'10px',
    border : '1px solid #e7e7e5',
    marginTop : '11px'
}
const textSize = {
    wordBreak : 'break-word',
    alignItems:'center',
    padding : '23px',
    fontSize : '15px'
}


const Cards = (props)=>{
    return(
            <a style={dec}>
                    <img src={props.img} alt={props.alter} style={imgSize}/>
                <p style={textSize}>{props.content}</p>
            </a>
        
    )
    
}
export default Cards;
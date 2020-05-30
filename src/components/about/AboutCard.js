import React from 'react';
import './AboutCard.css';

/*color,icon,content*/
/*icon      : Image path*/
/*title     : Titulo de la tarjeta*/
/*content   : Informacion de la tarjeta*/
/*color     : yellowHeader | blueHeader | purpleHeader*/
/*<AboutCard title='' icon='' color='' content=''/>*/

class AboutCard extends React.Component{
    render(){
        const {config} = this.props;
        {/*const imgs = [im0, im1, im2];*/}
         {/*{imgs[config.icon]}*/}
        return ( 
            <div className='AboutCard'>
                <div style={{flexGrow: 1,display:'flex',flexDirection:'column',alignItems: 'center'}} className={config.color}>
                    <img src={require(`${config.icon}`)} style={{height:'60px',marginTop:'15px'}} alt="logo" />
                    <p className='comical' style={{margin:'0px',width:'180px',textAlign:'center',fontWeight:'bold',fontSize:'18px'}}>{config.title}</p>
                </div>
                <div style={{flexGrow:4,margin:'10px'}} className='bodyCard'>
                    <div style={{height:'25px'}}></div>
                    {config.content}
                    <div style={{height:'25px'}}></div>
                </div>
            </div>
        )
    }
}

export default AboutCard;
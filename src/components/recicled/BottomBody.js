import React from 'react';
import '../css/structure.css';
{/*import LoginCard from '../LoginCard.js';*/}

const textLeft = {
    fontSize: '40px',
    color:'#8A8A8A',
    margin:'25px'
}

const MTOP = {
    height:'50px',
    width:'100%'
}

const CARDS = [
    {title:'Registre sus productos',
    content:'Haga un registro de todos los productos que se despachan en el establecimiento y edite la forma en que son comercializados',
    color:'yellowHeader',
    icon:'./images/product_des.png'},
    {title:'Genere y entregue facturas',
    content:'Ahora puede administrar facturas y entregarla a sus clientes de ser necesario',
    color:'blueHeader',
    icon:'./images/factura.png'},
    {title:'Administra los eventos',
    content:'Puede ver en tiempo real estadisticas y datos de lo que entra y sale de su negocio y muchas cosas mas.',
    color:'purpleHeader',
    icon:'./images/admin.png'}];

function BottomBody(){
    return (
        <div className="QssBottomBody">
            {/*<div className='comical' style={{flexGrow:1,maxWidth:'250px'}}><h1 style={textLeft}>Gourmet's Food</h1></div>
            <div style={{display:'flex', flexDirection: 'row', alignItems: 'stretch'}}>
                <LoginCard style={{flexGrow:1}} config={CARDS[0]}/>
                <LoginCard style={{flexGrow:1}} config={CARDS[1]}/>
                <LoginCard style={{flexGrow:1}} config={CARDS[2]}/>
            </div>*/}
             <div style={{ height:'350px',width:'100%'}}>
             </div>
        </div>
    );
}

export default BottomBody;
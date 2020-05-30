import React from 'react';
import '../css/structure.css';

function InfoFooter(props) {
  return (
    <React.Fragment>
        <div style={{margin:'15px'}}>
            <div>
                <p style={{color:'white'}}>Todos los derechos reservados Copyright © 2019, TreeSys</p>
                <a href='https://www.softnow.us' target='_blank' rel='noopener noreferrer'>https://www.softnow.us</a>
            </div>
            <div>
                <p style={{color:'white',fontSize:'18px'}}>Direcci&oacute;n</p>
                <p style={{color:'white',fontSize:'16px'}}>Calle 4ta, La Caleta, Boca Chica</p>
            </div>
        </div>
    </React.Fragment>
  );
}

export default InfoFooter;
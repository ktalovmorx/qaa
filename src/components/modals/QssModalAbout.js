import React from 'react';
import ReactDOM from 'react-dom';
import { Scrollbars } from 'react-custom-scrollbars';
import './QssModalAbout.css';

import AvisoLegal from './blocks/AvisoLegal.js';
import PropiedadIntelectual from './blocks/PropiedadIntelectual.js';
import PoliticaPrivacidad from './blocks/PoliticaPrivacidad.js';
/*import PoliticaVentas from './blocks/PoliticaVentas.js';*/
import Version from './blocks/Version.js';
/*import Responsabilidades from './blocks/Responsabilidades.js';*/

import $ from '../../../node_modules/jquery';
import Draggable from 'react-draggable';

const modalsBlock = document.getElementById('modals_root')
class QssModalAbout extends React.Component{
    constructor(props){
        super(props);
        this.state = {message:'Welcome'};
    }

    hideModal = () => {
        $('#modalabout').css('display','none');
    }

    render(){
        return ReactDOM.createPortal(
            
                <div id='modalabout' className='modal'>
                    <Draggable>
                        <div className='modal-content'>
                            <div className='modal-header'>
                                <span className='close' style={{cursor:'pointer'}} onClick={this.hideModal}>&times;</span>
                            </div>
                            <div className='modal-body'>
                                <div className='d-flex'>
                                    <div className='p-1 flex-grow-1'>
                                        <img src={require(`../../images/logQSS.png`)} 
                                    style={{height:'60px',margin:'5px',marginLeft:'-5px',cursor:'pointer'}} 
                                    alt='Logo'/>
                                    </div>
                                    <div className='p-1 flex-grow-1'>
                                    <p style={{color:'black',margin:'10px'}}>Todos los derechos reservados Copyright © 2020, TreeSys</p>
                                    </div>
                                </div>
                                <div className='d-flex'>
                                    <div className='flex-grow-1' style={{marginTop:'5px'}}>
                                        <ul className="nav nav-tabs ">
                                            <li className='nav-item' style={{fontSize:'13px'}}>
                                                <strong className='nav-link active' data-toggle="tab" data-target="#versionqss" style={{cursor:'pointer'}}>Versi&oacute;n</strong>
                                            </li>
                                            <li className='nav-item' style={{fontSize:'13px'}}>
                                                <strong className='nav-link' data-toggle="tab" data-target="#infoqss" style={{cursor:'pointer'}}>Propiedad Intelectual</strong>
                                            </li>
                                            <li className='nav-item' style={{fontSize:'13px'}}>
                                                <strong className='nav-link' data-toggle="tab" data-target="#legal" style={{cursor:'pointer'}}>Aviso Legal</strong>
                                            </li>
                                            <li className='nav-item' style={{fontSize:'13px'}}>
                                                <strong className='nav-link' data-toggle="tab" data-target="#privacy" style={{cursor:'pointer'}}>Privacidad</strong>
                                            </li>
                                        </ul>
                                        <div className='tab-content'>

                                            <div id='versionqss' className='tab-pane container active table-responsive'>
                                                <Scrollbars autoHide style={{height: '200px', position:'relative'}}>
                                                    <Version></Version>
                                                </Scrollbars>
                                            </div>
                                            <div className='tab-pane container fade' id='infoqss'>
                                                <Scrollbars autoHide style={{height: '200px', position:'relative'}}>
                                                    <PropiedadIntelectual></PropiedadIntelectual>
                                                </Scrollbars>
                                            </div>
                                            <div className='tab-pane container fade' id='legal'>
                                                <Scrollbars autoHide style={{height: '200px', position:'relative'}}>
                                                    <AvisoLegal></AvisoLegal>
                                                </Scrollbars>
                                            </div>
                                            <div className='tab-pane container fade' id='privacy'>
                                                <Scrollbars autoHide style={{height: '200px', position:'relative'}}>
                                                    <PoliticaPrivacidad></PoliticaPrivacidad>
                                                </Scrollbars>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='modal-footer'>
                                <button type='button' className='btn btn-outline-light' onClick={this.hideModal}>Cerrar</button>
                            </div>
                        </div>
                    </Draggable>
                </div>,modalsBlock
        )
    }
}

export default QssModalAbout;
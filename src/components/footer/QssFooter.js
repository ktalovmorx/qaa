import React from 'react';
import {NavLink, withRouter} from 'react-router-dom';
import './QssFooter.css';
import logo from '../../images/treesys.png';
import $ from '../../../node_modules/jquery';

class QssFooter extends React.Component{

  constructor(props){
    super(props);
    this.state = {message:'Welcome'}
  }

  openModal = () => {
    $('#modalabout').css('display','block');
  }

  render(){

    return (
      <div className='QssFooter'>
        <div style={{flexGrow:1}}>
          <img className='d-*-none' src={logo} style={{height:'60px',marginTop:'-50px'}} alt="logo" />
        </div>
        <div style={{flexGrow:1}}>
          <div style={{margin:'5px'}}>
            <ul className="nav" style={{backgroundColor:'transparent',margin:'0px',padding:'0px'}}>
              <li className="nav-item">
                <NavLink className="nav-link" to="/qss/login" exact title='Inicio' style={{fontWeight:'bold',color:'white'}} activeStyle={{color:'#e8cb75'}}>Inicio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/qss/about" exact title='Cont&aacute;ctanos' style={{fontWeight:'bold',color:'white'}} activeStyle={{color:'#e8cb75'}}>Cont&aacute;ctanos</NavLink>
              </li>
              <li className="nav-item">
                <b className="nav-link btn btn-outline-light" style={{color:'white',cursor:'pointer'}} onClick={this.openModal}>Sobre QSS</b>
              </li>
            </ul>
          </div>
        </div>
        <div style={{margin:'15px',marginRight:'0px',padding:'0px',flexGrow: 1}}>
          <p style={{color:'white',margin:'0px'}}>Todos los derechos reservados Copyright © 2020, TreeSys</p>
        </div>
      </div>

    );
  }
}

export default withRouter(QssFooter);
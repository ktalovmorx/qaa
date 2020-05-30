import React from 'react';
import './QssHeader.css';
import logo from '../../images/logQSSWhite.png';
import QssLittleHead from '../littleHead/QssLittleHead.js';
//import Button from '@material-ui/core/Button';
import {BrowserRouter, Switch, NavLink, withRouter} from 'react-router-dom';
import {getData} from './ApiFunctions.js';

const Route = require("react-router-dom").Route;

function Res(){
  return (
    <div>JA</div>
  ) 
}

class QssHeader extends React.Component{

  constructor(props){
    super(props);
    this.state = {allowedServices:[]}
  }

  componentDidMount(){
    getData(sessionStorage.getItem('qsst'),sessionStorage.getItem('qssc')).then( results => {
      console.warn(results);
    })
  }

  render(){
    return (
      <div className='QssHeader' id='headtop'>
        <QssLittleHead />
        
        <BrowserRouter>
          <div style={{display:'flex'}}>
          <img onClick={()=> this.props.action('leftOpen')} src={logo} style={{height:'70px',marginTop:'2px',marginLeft:'5px',cursor:'pointer'}} alt='Logo Qss' />
            <div style={{margin:'5px'}}>
              <ul className='nav' style={{margin:'0px',padding:'0px'}}>
                {
                }
                <li className='nav-item'>
                  <NavLink className='nav-link' to='/a' exact title='Inicio' style={{fontWeight:'bold',color:'white'}} activeStyle={{color:'#e8cb75'}}>Inicio</NavLink>
                </li>
              </ul>
            </div>
          </div>
          <Switch>
            <Route path='/a' exact={true} strict component= {Res}></Route>
            <Route path='/b' exact={true} strict component= {Res}></Route>
          </Switch>
        </BrowserRouter>
      </div>
    );
  }
}

export default withRouter(QssHeader);

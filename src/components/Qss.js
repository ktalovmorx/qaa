import React from 'react';
import {BrowserRouter, Switch} from 'react-router-dom';
import LoginBlock from './login/LoginBlock.js';
import QssFooter from './footer/QssFooter.js';
import QssModalAbout from './modals/QssModalAbout.js';
//import Dispatch from './despacho/Dispatch.js';
import QssContainer from './contenedor/QssContainer.js';
import './Qss.css';

/*import Route from 'react-router-dom/Route';*/
const Route = require("react-router-dom").Route;

const UserRef = ({match}) => {
  return (
    <React.Fragment>
      <h1>Hello {match.params.username} tiene el ID {match.params.id}</h1>
      <div>{console.log(match)}</div>
      <QssFooter/>
    </React.Fragment>
  );
}

const AboutRef = () => {
  return(
    <div className='Qss'>
      <div style={{height:'400px',width:'100%'}}>
        <h1>En hora buena, has accedido a QSS. Bienvenido!</h1>
      </div>
      <QssFooter/>
    </div> 
  );
}

const LoginRef = () => {
  return (
    <div className='Qss' style = {{display:'flex',flexDirection:'column',alignItems: 'center',justifyContent: 'center',backgroundColor:'#FEFEFE'}}>
      <LoginBlock/>
      <QssFooter/>
    </div>
  );
}

const QssContainerRef = () => {
  return (
    <div className='Qss'>
      <QssContainer/>
    </div>
  );
}

class Qss extends React.Component{
  render(){
    return(
      <div className='container-fluid' style={{padding:'0px'}}>
        <BrowserRouter>
            <Switch>
              <Route path='/' exact={true} strict component={LoginRef}/>
              <Route path='/qss/login' exact={true} strict component={LoginRef}/>
              <Route path='/qss/about' exact={true} strict component={AboutRef}/>
              <Route path='/qss/container' exact={true} strict component={QssContainerRef}/>
              <Route path='/qss/user/:username/:id' exact={true} strict component={UserRef}/>
            </Switch>
        </BrowserRouter>
        <QssModalAbout></QssModalAbout>
      </div>
    );
  }
}

export default Qss;
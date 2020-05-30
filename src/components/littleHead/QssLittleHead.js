import React from 'react';
import './QssLittleHead.css';
import '../Qss.css';
import { withRouter} from "react-router-dom";
import IconButton from '@material-ui/core/IconButton';
import HourglassFullRoundedIcon from '@material-ui/icons/HourglassFullRounded';
import {logOut} from '../ApiFunctions.js';

Number.prototype.formatDec = function(){
  if (parseInt(this)< 10){
    return `0${this}`;
  }else{
    return `${this}`;
  }
}

class QssLittleHead extends React.Component{

    constructor(props){
      super(props);
      this.state = {timenow:''}
      this.updateTime = this.updateTime.bind(this);
    }

    updateTime(){
      let current_datetime = new Date();
      let formatted_date = current_datetime.getFullYear() 
                            + "-" + 
                            (current_datetime.getMonth() + 1).formatDec() 
                            + "-" + 
                            current_datetime.getDate() 
                            + " " + 
                            (current_datetime.getHours()).formatDec() 
                            + ":" + 
                            (current_datetime.getMinutes()).formatDec() 
                            + ":" + 
                            (current_datetime.getSeconds()).formatDec()
      
      this.setState({timenow:formatted_date});
    }

    componentWillUnmount(){
      clearInterval(this.clockInterval);
    }

    componentDidMount(){
      this.clockInterval = setInterval(this.updateTime, 1000);
    }

    /**
     *  Close session
    */
    setUserLogOut = () =>{
    logOut().then(results => {
      if (results.status === true){
          this.props.history.push('/qss/login');
      }else{
          alert('No fue posible cerrar sesion, intente mas tarde');
      }
    })
    }

  render(){
    return (
      <div className='littleHead'>
        <IconButton aria-label='clock' style={{padding:'3px'}}>
          <HourglassFullRoundedIcon style={{height:'15px'}}/> <span className='typewheel' style={{color:'white',fontSize:'11px'}}>{this.state.timenow}</span>
        </IconButton>
        <span className='badge badge-danger outButton' style={{float:'right',cursor:'pointer',margin:'2.5px',marginRight:'10px'}} onClick={this.setUserLogOut}>Salir</span>
      </div>
    );
  }
}

export default withRouter(QssLittleHead);

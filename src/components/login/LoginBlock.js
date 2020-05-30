import React from 'react';
/*import jwt_decode from 'jwt-decode';*/
import $ from '../../../node_modules/jquery';
import { Scrollbars } from 'react-custom-scrollbars';
import { withRouter} from "react-router-dom";
import {getUsersOnLogin, getEstablishmentsFromUser, logUser, logInCompany} from './ApiFunctions.js';
import {toggleButtonState, logOut} from '../ApiFunctions.js';

import Button from '@material-ui/core/Button';
import Image from './components/Image.js';

import './LoginBlock.css';

const companiesBlock = {
    display: 'flex', 
    justifyContent: 'space-between',
    alignItems: 'stretch', 
    flexWrap:'wrap', 
    alignContent: 'stretch',
    marginTop:'20px',
    borderColor: 'rgba(96, 121, 98, 0.2)',
    borderStyle: 'solid',
    borderWidth: '3px',
    borderRadius:'3px',
    padding:'5px'
}

const titleLogBlock = {
    padding:'10px',
    margin:'0px',
    marginTop:'20px',
    color:'white',
    textAlign:'center',
    fontWeight:'bold',
    fontSize:'18px',
    borderTopStyle:'solid',
    borderTopWidth:'1px',
    borderTopColor:'white',
    letterSpacing:'3px'
}

/*
    El componente LOGIN
*/
class LoginBlock extends React.Component{
    constructor(props){
        super(props);
        this.state = {  message:'Bienvenido, ingrese a su perfil',
                        userAccess: '',
                        userName:'',
                        password:'',
                        users:[],
                        companies:[]
                    }
        this.inputRef = React.createRef();
        this.passRef = React.createRef();
        this.setUser = this.setUser.bind(this);
        this.setCompany = this.setCompany.bind(this);
    }

    /**
     *  Set visibility of hints. The hints are the name of @user/image 
     *  and the gray blink point
     * 
     * @param {} - -
     * 
    */
   setHintsVisibility(){
        if (this.state.userAccess.length>0 || this.inputRef.current.value !== ''){
            $('#loading').hide();
            $('#viewtext').show();
        }else{
            $('#loading').show();
            $('#viewtext').hide();
        }
    }

    setVisibility(selector, visility){
        $(selector).css('display',visility);
    }

    hideLoginForm(){
        $('#userLoginForm').css('display','none');
        $('#establismentLoginForm').css('display','block');
    }

    showLoginForm = ()=> {
        this.setState({message:'Bienvenido, ingrese a su perfil'});
        $('#userLoginForm').css('display','block');
        $('#establismentLoginForm').css('display','none');
    }

    hideStablishmentForm(){
        $('#establismentLoginForm').css('display','none');
        $('#userLoginForm').css('display','block');
    }

    showStablishmentForm = () =>{
        this.setState({message:'Acceda a su \u00E1rea de trabajo'});
        $('#establismentLoginForm').css('display','block');
        $('#userLoginForm').css('display','none');
    }

    /**
    *   Quita el efecto de tamano ampliado a cualquier imagen del login
    */
    removeSizeEffect(){
         
        $.each(this.state.users, function( index, user ) {
            $(`#ulog_${user.userAccess}`).css({'height':'65px','margin-bottom':'5px'});
        });
    }

    /**
     *  Modify the style of an object temporally , given a selector
     * 
     * @param {string} selector 
     * 
    */
    putSizeEffect = (selector) => {
        /*Colocamos efecto de tamano a la imagen seleccionada*/
        $(selector).css({'height':'125px','margin-top':'0px'});
    };

    /**
     *  Reset formulary
     * 
     * @param {event} event inherit
     * 
    */
    resetForm = (event) => {

        this.inputRef.current.value = '';
        this.passRef.current.value = '';

        this.setState({password: ''});
        this.setState({userAccess: ''}, () => {
                this.setHintsVisibility()
            }
        );

        /*Quitamos el efecto de tamano a todas las imagenes*/
        this.removeSizeEffect();
    };

    /**
     *  Close session
    */
    setUserLogOut = () =>{
        logOut().then(results => {
            if (results.status === true){
                this.showLoginForm();
                this.props.history.push('/qss/login');
            }else{
                alert('No fue posible cerrar sesion, intente mas tarde');
            }
        })
    }

    /**
     *  Get the associated companies from the user
     * 
     * @param {string} userId -
     * @param {string} token -
     * 
    */
    getEstablishments = (token) => {
        getEstablishmentsFromUser(token).then(results=>{
            this.setState( {companies:results},()=>{
                if (this.state.companies.length === 0){
                    /*El usuario no esta registrado en ninguna compania*/
                }
            });
        })
    };

    /**
     *  Select a company from user companies posibilities
     * 
     * @param {string} companyId inherit
     * 
    */
   setCompany = (establishmentId) => {
        let st = sessionStorage;
        logInCompany(st.getItem('qsst'), establishmentId)
        .then(results => {
            if (results.apiResponse.find( (company) => company.establishmentId === establishmentId ) ){
                st.setItem('qssc', establishmentId);
            }
        })
        .catch(err=>{
            console.warn(err)
        })

        /*Ir a la vista de despacho*/
        this.props.history.push('/qss/container');
    };

    /**
     *  Submit login form
     * 
     * @param {event} event inherit
     * 
    */
    submitLoginForm = (event) => {
        event.preventDefault();
        toggleButtonState('btnLog', 'Espere...');
        logUser(this.inputRef.current.value, this.passRef.current.value)
        .then(results => {
            if (this.state.userAccess.length>0 || this.inputRef.current.value){
                if (this.state.password){
                    if (results.status === true){
                        /*Almacena el Token en el sessionStorage*/
                        sessionStorage.setItem('qssa', results.userAccess);
                        sessionStorage.setItem('qsst', results.token);
                        
                        /*Muestra los establecimientos asociados a este usuario*/
                        this.getEstablishments(results.token);
                        this.hideLoginForm();
                        this.showStablishmentForm();
                    }else{
                        alert(results.message);
                    }
                }else{
                    this.passRef.current.focus();
                }
            }else{
                this.inputRef.current.focus();
            }
        })
        .catch(err => {console.log(err)});

        toggleButtonState('btnLog','Continuar');

    };

    /**
     *  Handler for user input
     * 
     * @param {event} event inherit
     * 
    */
    userInputHandler = (event) => {
        this.setState({userAccess: event.target.value},()=>{
            this.setHintsVisibility();
            this.removeSizeEffect();
        });
    };

    /**
     *  Handler for password input
     * 
     * @param {event} event inherit
     * 
    */
    userPasswordHandler = (event) => {
        this.setState({password: event.target.value});
    }

    /**
     *  Set an user to log in
     * 
     * @param {css selector} elementId inherit
     * @param {string} userAccess inherit
     * 
    */
    setUser = (elementId, userAccess) => {
        /*Quitar el atributo activeLogImage a todas las imagenes*/
        let xs = document.querySelectorAll('.activeLogImage');
        
        for (var i=0; i<xs.length;i++){
            var elem_x = xs[i];
            elem_x.removeAttribute("class");
        }

        /*Colocar el atributo activeLogImage a la imagen seleccionada*/
        let elem = document.getElementById(elementId);
        elem.setAttribute('class', 'activeLogImage');

        /*Modifica el tamano de la imagen seleccionada*/
        this.putSizeEffect(`#${elementId}`);

        /*Establecemos el estado*/
        this.setState({userAccess:userAccess});
        this.inputRef.current.value = userAccess;
        this.setHintsVisibility();

        /*Obtiene el nombre del usuario*/
        let uname = this.getUserName(this.inputRef.current.value);
        this.setState({userName:uname});
    };

    getUserName(pattern){
        let username = null;
        username = this.state.users.find(user => user.userAccess === pattern);
        username = `${username.userName} ${username.userLastName}` ;
        return username;
    }

    /**
     *  Set the user who was logged before. Is an well effect!
     * 
     * 
    */
    setLastUserSelection(){
        let lastUserAccess = sessionStorage.getItem('qssa');
        if (lastUserAccess !== null){
            /*Obtiene el userAccess del usuario que le corresponda este ID*/
            for (let i = 0; i<this.state.users.length; i++){
                if (this.state.users[i].userAccess === lastUserAccess){
                    this.inputRef.current.value = this.state.users[i].userAccess;
                    
                    /*Obtiene el nombre del usuario*/
                    let uname = this.getUserName(this.inputRef.current.value);
                    this.setState({userName:uname});

                    /*Establecemos el estado*/
                    this.setState({userAccess:this.state.users[i].userAccess});
                    this.setHintsVisibility();
                    break;
                }else{
                    continue;
                }
            }
        }

    }

    componentDidMount() {
        $('#viewtext').hide();
        
        /*Colocar el foco en el INPUT para ingresar userAccess*/
        this.inputRef.current.focus();
        getUsersOnLogin().then(results=>{
            this.setState({users:results},()=>{this.setLastUserSelection()});
        });
    }

    render(){
        let emptyloc;
        if (this.state.companies.length===0 && this.state.userAccess !== ''){
            emptyloc =   <div className='alert alert-dark' style={{heigth:'100%',margin:'0px'}}>
                            <strong style={{fontSize:'14px'}}>Aviso!</strong> No tienes acceso a ning&uacute;n comercio.
                         </div>
        }else{
            emptyloc = <div></div>
        }
        return(
            <div className='LoginBlock'>
                <div className='greenHeader'>
                    <img src={require('../../images/logQSSWhite.png')} style={{height:'100px',marginTop:'50px'}} alt="logo" />
                    <p style={titleLogBlock}>{this.state.message}</p>
                </div>
                <div className='bodyCardLog'>
                    <div id='establismentLoginForm' style={{margin:'10px',marginBottom:'0px',display:'none'}}>
                        <div className='d-flex' style={{marginTop:'20px'}}>
                            {/*<div>
                                <div type='button' name='buttonBack' className='btn btn-success btn-lg genericGreen overBack' 
                                    data-toggle='tooltip' title='Volver atr&aacute;s' onClick={this.setUserLogOut}>Regresar</div>
                            </div>*/}
                        
                            {/*<p className='europe_undeground_black' style={{fontSize: '24px',lineHeight:'30px',letterSpacing:'3px'}}>
                                Bienvenido
                            </p>*/}
                            <span className='badge badge-light' style={{fontSize: '24px',whiteSpace: 'nowrap', width: '100%', overflow: 'hidden',textOverflow: 'ellipsis'}}>{this.state.userName}</span>
                        </div>
                        <div style={{height:'60px'}}>
                            <p className='europe_undeground_black' style={{margin: '35px 0px 0px 0px',fontSize:'18px',color:'gray'}}>
                            <span className='spinner-grow spinner-grow-sm text-info' style={{marginRight:'5px',marginBottom:'5px'}}></span> Seleccione un &aacute;rea de trabajo...
                            </p>
                        </div>
                        <div style={companiesBlock}>
                            {
                                this.state.companies.map( (company, index) => 
                                    <div key={index} className='container-fluid col-sm-3 col-md-4 col-lg-4 col-xl-4' style={{padding:'0px'}}>
                                        <Image 
                                            id={`${company.establishmentId}`} 
                                            folder={'companies'} 
                                            src={`${company.establishmentLogo}`}
                                            name = {company.establishmentName}
                                            action = {this.setCompany}></Image>
                                    </div>
                                )
                            }
                            {emptyloc}
                        </div>
                        <Button color='primary' size='small' style={{float:'right',fontSize:'12px'}} onClick={this.setUserLogOut} >Volver atr&aacute;s</Button>
                    </div>
                    <form id='userLoginForm' style={{margin:'10px',marginTop:'30px',display:'block'}} onSubmit={this.submitLoginForm} autoComplete='off'>
                        <div>
                            <input className='form-control' type='search' name='search' ref={this.inputRef} placeholder='Usuario...' onChange={this.userInputHandler} autoComplete='off'/>
                        </div>
                        <div style={{display:'flex',flexDirection:'row',alignContent: 'center',padding:'0px',marginTop:'15px'}}>
                            <div className='col-md-6 col-sm-6 col-lg-6' style={{paddingLeft:'0px'}}>
                                <div className='container-fluid' style={{padding:'0px 10px 0px 0px',borderRightStyle:'solid',borderRightColor:'gray',borderRightWidth:'2px'}}>
                                    <input className='form-control' type='password' name='password' placeholder='Contrase&ntilde;a' ref={this.passRef} onChange={this.userPasswordHandler} autoComplete='off'/>
                                    <button id='btnLog' type="submit" className="btn btn-success genericGreen" style={{width:'100%',marginTop:'3px',fontWeight:'bold'}}>Continuar</button>
                                    <button type="button" className="btn btn-secondary" style={{width:'100%',marginTop:'3px',fontWeight:'bold'}} onClick={this.resetForm}>Limpiar</button>
                                    <div id='loading' className="spinner-grow text-dark" style={{display:'block',height:'15px',width:'15px',float:'left',marginTop:'10px'}}></div>
                                    <a id='viewtext' href='/' style={{fontSize:'14px',margin:'5px'}}>@{this.state.userAccess}</a>
                                </div>
                            </div>  
                            <Scrollbars autoHide className='col-md-6 col-sm-6 col-lg-6' style={{ height: '200px',position:'relative',padding:'0px'}}>
                                <div className='container-fluid' style={{padding:'0px',margin:'0px'}}>
                                    {
                                        this.state.users.filter(user=>user.userAccess.includes(this.state.userAccess)).map( (user, index) => 
                                            <div key={index} className='col-sm-6 col-md-6 col-lg-6 col-xl-6' style={{margin:'0px',padding:'0px',float:'left'}}>
                                                <Image 
                                                    id={`${user.userAccess}`} 
                                                    folder={'users'} 
                                                    src={`${user.userImage}`} 
                                                    name={user.userAccess} 
                                                    action = {this.setUser}></Image>
                                            </div>
                                        )
                                    }
                                </div>
                            </Scrollbars>
                        </div>
                    </form>
                </div>
            </div>
        );
    }
}

export default withRouter(LoginBlock);
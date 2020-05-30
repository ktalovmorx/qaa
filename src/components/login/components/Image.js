import React from 'react';
/*import $ from '../../../node_modules/jquery';*/

class Image extends React.Component{
    constructor(props){
        super(props);
        this.state = {'x':0};
    }

    componentWillUnmount() {
        /*console.log('Desmontando imagen');*/
    }

    render(){
        const {folder, src, name, id, action} = this.props;
        let image = null;
        if (this.props.folder === 'users'){
            image = <img id={`ulog_${id}`} 
                            data-toggle="tooltip" 
                            title=''
                            className='ulog rounded' 
                            src={require(`../../../images/${folder}/${src}`)} 
                            style={{height:'65px',marginBottom:'5px',cursor:'pointer',borderColor: 'rgba(96, 121, 98, 0.2)',borderStyle: 'solid',borderWidth: '3px',borderRadius:'3px'}}
                            name={name} 
                            onClick={() => action(`ulog_${id}`,`${name}`)} alt='user'/>
        }else{
            image = <img id={id} 
            data-toggle="tooltip" 
            title=''
            className='ulog rounded' 
            src={require(`../../../images/${folder}/${src}`)} 
            style={{marginTop:'5px', maxHeight:'40px', cursor:'pointer',borderColor: 'rgba(96, 121, 98, 0.2)',borderStyle: 'solid',borderWidth: '3px',borderRadius:'3px'}} 
            name={name} 
            onClick={() => action(id)} alt='user'/>
        }

        return (image);
    }
}

export default Image;
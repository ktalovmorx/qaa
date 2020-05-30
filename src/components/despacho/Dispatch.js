import React from 'react';
import { withRouter} from "react-router-dom";

class Dispatch extends React.Component{
    constructor(props){
        super(props)
        this.state = {
            useraccess:sessionStorage.getItem('qssa'),
            establishmentId:sessionStorage.getItem('qssc'),
            token:sessionStorage.getItem('qsst')
        }
    }

    render(){
        return (
            <div style={{marginTop:'100px'}}>
                <h3>Despacho de QSS</h3>
            </div>
        );
    }
}

export default withRouter(Dispatch);
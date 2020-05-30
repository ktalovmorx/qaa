import React from  'react';
import './generics.css';

function PoliticaVentas(){
    return (
        <React.Fragment>
            <table className='table table-sm table-borderless'>
                <caption style={{width:'100%'}}>Informaci&oacute;n del sistema</caption>
                <tbody >
                    <tr>
                        <td><p>Nombre</p></td>
                        <td>Qss</td>
                    </tr>
                    <tr>
                        <td><p>Versi&oacute;n</p></td>
                        <td>0.1</td>
                    </tr>
                    <tr>
                        <td><p>Desarrollo</p></td>
                        <td>2019-2020</td>
                    </tr>
                </tbody>
            </table>
        </React.Fragment>
    );
}

export default PoliticaVentas;
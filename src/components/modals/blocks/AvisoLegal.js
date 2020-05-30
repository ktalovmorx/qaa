import React from  'react';
import './generics.css';

function AvisoLegal(){
    return (
        <div>
            <h4 style={{marginTop:'10px'}}>Aviso Legal</h4>
            <p style={{textIndent:'10px'}}> En cumplimiento del Reglamento General de Protecci&oacute;n de Datos UE 2019/### (@@@@) se informa que 
                esta p&aacute;gina Web es propiedad de TreeSys, (en adelante TREESYS) con NIF nº xxxxxxxxx y domicilio 
                en Calle 4ta,La Caleta,Boca Chica #7 2º e Inscrita en el Registro Mercantil de Madrid en el tomo 28812, 
                Libro 0, Folio 97 Secci&oacute;n 8 Hoja M 518745 Inscripci&oacute;n 1º.
                Para cualquier consulta o propuesta, puede contactarnos en el e-mail: softnow.us@gmail.com
                Esta p&aacute;gina Web se rige por la normativa exclusivamente aplicable en Rep&uacute;blica Dominicana, quedando 
                sometida a ella tanto nacionales como extranjeros que utilicen esta Web.
            </p>
            <p>
                Este sistema puede estar sujeto a cambios en cualquier momento para nuevas versiones o mejoras en tanto que para
                aquellos que ya han adquirido el sistema los cambios se efectuan con el concentimiento del mismo.
                Para el publico en general podremos modificar la presentaci&oacute;n y configuraci&oacute;n de nuestro sistema, ampliar o reducir servicios, 
                e incluso suprimirla de la Red, as&iacute; como los servicios y contenidos prestados, todo ello de forma unilateral y sin previo aviso. 
            </p>
        </div>
    );
}

export default AvisoLegal;
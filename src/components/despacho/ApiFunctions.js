import axios from 'axios';

export const getData = (userToken, establishmentId) => {
    return axios(
        {
            method: 'post',
            url: 'http://localhost:5000/api/get/user/data',
            data: {'userToken':sessionStorage.getItem('qsst'),'establishmentId':sessionStorage.getItem('qssc')},
            headers: {
                'withCredentials': true,
                'Content-Type':'application/json',
                'Access-Control-Allow-Origin': '*'
            }
        }
    )
    .then(
        results=>{
            return results.data;
        }
    )
    .catch(err=>{console.warn(err)})
}

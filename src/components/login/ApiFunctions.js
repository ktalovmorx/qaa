import axios from 'axios';
import sha1 from 'sha1';

export const logUser = (user, password) => {
    return axios(
        {
            method: 'post',
            url: 'http://localhost:5000/api/auth/u',
            data: {userAccess:user, userPassword:sha1(password)},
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
}

export const logInCompany = (userToken, establishmentId) => {
    return axios(
        {
            method: 'post',
            url: 'http://localhost:5000/api/auth/e',
            data: {'userToken':userToken, 'establishmentId':establishmentId},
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

export const getEstablishmentsFromUser = (token) =>{
    return axios
    .post('http://localhost:5000/api/get/establishments', {'userToken':token})
    .then(
        results=>{
            return results.data.apiResponse;
        }
    )
}

/*
* Return all the users registered in the database
*/
export const getUsersOnLogin = () =>{
    return axios
    .post('http://localhost:5000/api/get/users', {})
    .then(
        results=>{
            return results.data;
        }
    )
    .catch(err =>{console.log(err)})
}

/*fetch('http://localhost:5000/api/auth/e',
    {
        method:'POST',
        headers:{
                'Content-Type':'application/json',
                'Access-Control-Allow-Origin': '*'
                },
        credentials:'same-origin',
        mode:'cors',
        body:JSON.stringify({userToken:token, establishmentId:establishmentId})
    })
    .then(response => response.json())
    .then(data => {console.log(data)})*/
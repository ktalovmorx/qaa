import axios from 'axios';

export const toggleButtonState = (id, msg) =>{
    let btn = document.getElementById(id);
    if (btn.disabled === true){
        if (typeof msg === 'undefined' || msg === '' || msg === ' '){
        }else{
            btn.innerHTML = msg;
        }
        btn.disabled = false;
    }else{
        if (typeof msg === 'undefined' || msg === '' || msg === ' '){
        }else{
            btn.innerHTML = msg;
        }
        btn.disabled = true;
    }
}

export const logOut = () => {
    return axios(
        {
            method: 'post',
            url: 'http://localhost:5000/api/auth/logout',
            data: {userToken:sessionStorage.getItem('qsst')},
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
    .catch(err=>{console.log(err)})
}

/*fetch('api/auth/e',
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
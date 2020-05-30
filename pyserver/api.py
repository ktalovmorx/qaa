#!/usr/bin/env python
# -*- coding: UTF-8 -*-

import flask
import flask_mysqldb
import flask_bcrypt
from flask_cors import CORS
import hashlib
from flask import json, jsonify, request, url_for, redirect
from flask import abort, render_template, Flask, flash
from flask import Blueprint
from jinja2 import TemplateNotFound
import time
from tinysession import TSession

app = Flask(__name__)
#https://flask-mysqldb.readthedocs.io/en/latest/
app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_PORT'] = 3306
app.config['MYSQL_DB'] = 'qssDB'
app.config['MYSQL_USER'] = 'jomorales'
app.config['MYSQL_PASSWORD'] = '92TKOIzE88cIxjdf'
app.config['MYSQL_CURSORCLASS'] = 'DictCursor'
app.config['SECRET_KEY'] = 'josemora'
app.secret_key = 'josemora'

mysql = flask_mysqldb.MySQL(app)
bcrypt = flask_bcrypt.Bcrypt(app)
CORS(app)

#---------------------TESTING FUNCTIONS---------------------------
@app.route('/another')
def another():
    return '<div><p>Redireccionado sin intervencion divina</p></div>'

@app.route('/redir')
def redir():
    return redirect(url_for('another'))

@app.route('/ip')
def ip():
    if request.environ.get('HTTP_X_FORWARDED_FOR') is None:
        return jsonify({'ip': request.environ['REMOTE_ADDR']}), 200
    else:
        return jsonify({'ip': request.environ['HTTP_X_FORWARDED_FOR']}), 200

@app.route('/')
def index():
    flash('hello')
    return render_template('test.html', name='jose')

def __toFile(fname, data):
    """
    Permite exportar informacion a un archivo de texto
    """

    fx = open(fname,'a')
    fx.write(str(data)+'\n')
    fx.close()

def decoTimedOut(method):
    """
    Decorador que verifica la inactividad en cada interaccion con la API 
    """

    def do(*args):
        __toFile('deco.txt', 'deco_call')
        method(*args)
    return do

#-----------------------------TINYSESSION REQUIRIMENTS AND CONTROL----------------------


@app.route('/api/tns/<string:operation>/<string:key>/<string:value>')
def tinySession(operation, key='', value='', destroyIfTimeout=1, privateMethod=False):
    """
    Controlador de la libreria de sesiones ownSession
    """

    #http://localhost:5000/api/tns/addKey/key/value
    #http://localhost:5000/api/tns/getKey/key/*
    #http://localhost:5000/api/tns/setKey/key/value
    #http://localhost:5000/api/tns/createSession/*/*
    #http://localhost:5000/api/tns/destroySession/*/*
    #http://localhost:5000/api/tns/isTimedOut/*/*
    DEFAULT_KEYS = {'token':None}
    SESSION_TIMEOUT = 60
    SESSION_TRIGGER = tinyTimedOutTrigger
    tns = TSession('tinyDB', request, DEFAULT_KEYS, SESSION_TIMEOUT, SESSION_TRIGGER)
    if operation == 'createSession':
        tns(key)
    elif operation == 'destroySession':
        tns.destroySession()
    elif operation == 'addKey':
        tns.addKey(key, value, privateMethod)
    elif operation == 'getKey':
        tns.getKey(key, privateMethod)
    elif operation == 'setKey':
        tns.setKey(key, value, privateMethod)
    elif operation == 'isTimedOut':
        tns.isTimedOut(destroyIfTimeout)
    else:
        raise ValueError("La operacion indicada no es valida")
    return tns.tnsresult

def tinyTimedOutTrigger(sessionKeys):
    """
    Este funcion (trigger) se ejecuta si la sesion sobrepaso el tiempo de inactividad.
    """

    utoken = sessionKeys['__sessionToken']
    cur = mysql.connection.cursor()
    cur.execute("UPDATE useraccess SET userToken='-', userState=0, loginDate=%(loginDate)s WHERE userToken=%(userToken)s;",{'loginDate':ctimeToDateTime('%Y-%m-%d %H:%M:%S'),'userToken':utoken})
    mysql.connection.commit()

#-----------------------------GENERIC USE FUNCTIONS----------------------

def ctimeToDateTime(format):
    """
    Retorna la fecha actual en el formato deseado
    """

    return time.strftime(format, time.localtime())

@app.route('/api/sha1/base/<string:value>')
def generateOnBase(value):
    """
    Devuelve el codigo SHA1 de una entrada. 
    Le anade una llave 'secreta' a la entrada
    """

    value = value + '_881k##sk{98'
    result = hashlib.sha1(value.encode())
    return result.hexdigest()

@app.route('/api/sha1/<string:value>')
def generatePlain(value):
    """
    Devuelve el codigo SHA1 de una entrada
    """

    result = hashlib.sha1(value.encode())
    return result.hexdigest()


#---------------------TEMPLATE FUNCTIONS---------------------------
@app.errorhandler(404)
def page_not_found(error):
    return render_template('error404.html'), 404


#------------------------EXTRACT DATA FUNCTIONS---------------------
@app.route('/api/get/products', methods=['POST'])
@app.route('/api/get/products/<string:establishmentId>', methods=['POST'])
def getProducts(establishmentId='*'):
    """
    Devuelve los productos registrados en un establecimiento 
    o bien la lista de productos global
    """
    isOut = isTimedOut(1)
    curFetch = (False,)
    if not isOut['isTimedOut']:
        #--Your code goes here
        curFetch = ''#cur.fetchall()
    response = {'apiResponse':curFetch, 'isTimedOut':isOut}
    return jsonify(response)

@app.route('/api/get/products/stock/<string:establishmentId>')
def getStocks(establishmentId):
    """
    Retorna un detalle del stock disponible de un establecimiento
    """
    isOut = isTimedOut(1)
    curFetch = (False,)
    if not isOut['isTimedOut']:
        #--Your code goes here
        curFetch = ''#cur.fetchall()
    response = {'apiResponse':curFetch, 'isTimedOut':isOut}
    return jsonify(response)

def getUserId(userToken):
    """
    Obtiene el id del usuario dado su token
    """

    cur = mysql.connection.cursor()
    cur.execute("SELECT userId from useraccess WHERE userToken=%(userToken)s ",{'userToken':userToken})
    resp = cur.fetchone()
    if resp:
        return resp['userId']
    else:
        return False

def getUserProductFavorites(userToken, establishmentId):
    """
    Retorna los productos favoritos del usuario
    Es un metodo general, NO APLICAR VERIFICACION DE SESION DIRECTAMENTE
    """

    cur = mysql.connection.cursor()
    cur.execute("""SELECT * FROM favorites 
                    INNER JOIN useraccess ua 
                    ON ua.userToken=%(userToken)s
                    AND ua.establishmentId = %(establishmentId)s
                    """,{'userToken':userToken,'establishmentId':establishmentId})
    curFetch = cur.fetchall()
    cur.close()

    return curFetch

def getUserTickets(userToken, establishmentId):
    """
    Devuelve las facturas asociadas al usuario que se esta registrado
    Es un metodo general, NO APLICAR VERIFICACION DE SESION DIRECTAMENTE
    """

    cur = mysql.connection.cursor()
    cur.execute("""
    SELECT * 
    FROM tickets
    INNER JOIN useraccess ua
    ON tickets.userId = ua.userId 
    AND ua.userToken = %(userToken)s 
    AND ua.establishmentId = %(establishmentId)s 

    """,{'userToken':userToken,'establishmentId':establishmentId})
    curFetch = cur.fetchall()
    cur.close()

    return curFetch

def getUserPerfil(userToken):
    """
    Devuelve los datos referentes al perfil del usuario que se a registrado.
    Es un metodo general, NO APLICAR VERIFICACION DE SESION DIRECTAMENTE
    """

    cur = mysql.connection.cursor()
    cur.execute("""
    SELECT users.userAccess,
           users.userName,
           users.userLastName,
           users.userImage,
           users.userAddress,
           users.userMail,
           users.userPhone,
           users.userCard,
           users.userGender,
           users.userDocumentId,
           users.userBirthday
    FROM users
    INNER JOIN useraccess ua
    ON ua.userId=users.userId AND userToken=%(userToken)s
    LIMIT 1""",{'userToken':userToken})
    curFetch = cur.fetchall()
    cur.close()

    return curFetch

def getUserPermisions(userToken, establishmentId):
    """
    Devuelve los permisos de un usuario
    """

    cur = mysql.connection.cursor()
    cur.execute("""
        SELECT 
            per.establishmentId,
            per.moduleId,
            mo.moduleName,
            mo.moduleIcon,
            mo.moduleDescription
        FROM
            permisions per
        INNER JOIN modules mo
            ON mo.moduleId = per.moduleId AND mo.moduleState=1
        INNER JOIN useraccess us
            ON us.userToken=%(userToken)s
            AND us.establishmentId=%(establishmentId)s
            AND us.establishmentId=per.establishmentId 
            AND us.userId=per.userId
    """,{'userToken':userToken, 'establishmentId':establishmentId})
    curFetch = cur.fetchall()
    cur.close()

    return curFetch

@app.route('/api/get/user/data', methods=['POST'])
def getData():
    """
    Retorna los datos basicos necesarios para la gestion del sistema
    """
    json_data = request.get_json()
    userToken = json_data['userToken']
    establishmentId = json_data['establishmentId']

    permisions = getUserPermisions(userToken, establishmentId)
    profile = getUserPerfil(userToken)
    favoriteProducts = getUserProductFavorites(userToken, establishmentId)
    tickets = getUserTickets(userToken, establishmentId)

    return jsonify({'userPerfil':profile, 'userProductFavorites':favoriteProducts, 'userTickets':tickets, 'userPermisions':permisions})

@app.route('/api/get/establishments', methods=['POST'])
def getEstablishmentsFromUser():
    """
    Obtiene los establecimientos asociados a un usuario
    """
    
    isOut = isTimedOut(1)
    curFetch = (False,)
    if not isOut['isTimedOut']:
        json_data = request.get_json()
        utoken = json_data['userToken']
        cur = mysql.connection.cursor()
        cur.execute("""SELECT st.establishmentId,
                        st.establishmentLogo,
                        st.establishmentName
                FROM useraccess as us
                INNER JOIN establishments as st 
                ON (st.establishmentId=us.establishmentId AND us.userToken=%(userToken)s)""",{'userToken':utoken})
        curFetch = cur.fetchall()
        cur.close()
    response = {'apiResponse':curFetch, 'isTimedOut':isOut}

    return jsonify(response)

@app.route('/api/get/users', methods=['POST'])
def getUsersOnLogin():
    """
    Devuelve los usuarios de la base de datos
    """

    cur = mysql.connection.cursor()
    cur.execute("SELECT userId,userName,userLastName,userAccess,userImage FROM users WHERE 1 ORDER BY userName;")
    response = cur.fetchall()
    cur.close()

    return jsonify(response)

#------------------------AUTHENTICATION FUNCTIONS---------------------

@app.route('/api/auth/isTimedOut/<int:destroyIfTimeout>', methods=['GET','POST'])
def isTimedOut(destroyIfTimeout=1):
    """
    Verifica si hay una sesion activa y si la misma no esta sobrepasada
    en tiempo de inactividad
    """

    response = tinySession('isTimedOut', '', '', destroyIfTimeout)
    return response

@app.route('/api/auth/logout', methods=['GET', 'POST'])
def logOut():
    """
    Cierra sesion de usuario
    """

    tinySession('destroySession')
    #flash('You were logged out')

    json_data = request.get_json()
    cur = mysql.connection.cursor()
    cur.execute("UPDATE useraccess SET userToken='-', userState=0, loginDate=%(loginDate)s WHERE userToken=%(userToken)s;",{'loginDate':ctimeToDateTime('%Y-%m-%d %H:%M:%S'),'userToken':json_data['userToken']})
    mysql.connection.commit()

    if cur.rowcount > 0:
        response = 'Sesion cerrada satisfactoriamente'
    else:
        response = 'El usuario no tiene sesion activa'
    cur.close()

    return jsonify({'response':response,'rows_affected':cur.rowcount,'status':True})

@app.route('/api/auth/e', methods=['POST'])
def loginStablishment():
    """
    Retorna las informaciones necesarias de un usuario para acceder
    a un establecimiento especifico
    """

    isOut = isTimedOut(1)
    curFetch = (False,)
    if not isOut['isTimedOut']:
        json_data = request.get_json()
        token = json_data['userToken']
        establishmentId = json_data['establishmentId']
        cur = mysql.connection.cursor()
        cur.execute("""SELECT establishmentId FROM useraccess WHERE 
                        userToken=%(userToken)s 
                        AND establishmentId=%(establishmentId)s""",
                        {'userToken':token,'establishmentId':establishmentId})
        curFetch = cur.fetchall()
    response = {'apiResponse':curFetch, 'isTimedOut':isOut}

    return jsonify(response)

@app.route('/api/auth/u', methods=['POST'])
def loginFront():
    """
    Retorna una respuesta de acuerdo al estado de 
    acceso que se obtenga al intentar iniciar sesion en la plataforma
    """

    cur = mysql.connection.cursor()
    json_data = request.get_json()
    getAccess = json_data['userAccess']
    getPassword = json_data['userPassword']
    
    cur.execute("SELECT userPassword,userName,userLastName,userImage,userAddress,userCard,userDocumentId,userPhone,userAccess,userId FROM users WHERE ( userAccess=%(userAccess)s AND userPassword=%(userPassword)s);",{'userAccess':json_data['userAccess'], 'userPassword':json_data['userPassword']})
    #cur.execute("SELECT userPassword,userId FROM users WHERE ( userAccess='%s' AND userPassword='%s');"%(getAccess,getPassword))
    response = cur.fetchone()
    
    if response:
        if response['userPassword'] == getPassword:
            token = flask_bcrypt.generate_password_hash("%s_%f_%s_881k##sk{98"%(getAccess, time.time(), response['userId'])).decode()
            
            tinySession('createSession', token)
            tinySession('setKey', 'token', token)
            
            #-- Registra la conexion del usuario            
            cur.execute("UPDATE useraccess SET userToken=%(userToken)s, loginDate=%(loginDate)s, userState=1 WHERE userId=%(userId)s;", {'userToken':token, 'loginDate':ctimeToDateTime('%Y-%m-%d %H:%M:%S'),'userId':response['userId']})
            mysql.connection.commit()
            result = jsonify({'status':True, 'message':'Acceso autorizado', 'userAccess':getAccess, 'token':token})
        else:
            result = jsonify({'status':False, 'message':'Usuario y/o contrasena incorrectos'})
    else:
        result = jsonify({'status':False, 'message':'Usuario y/o contrasena incorrectos'})
    cur.close()

    return result

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
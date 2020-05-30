DROP DATABASE IF EXISTS qssDB;
CREATE DATABASE IF NOT EXISTS qssDB;

USE qssDB;

/*TABLA DE USUARIOS*/
CREATE TABLE users(
	userId VARCHAR(256) NOT NULL COMMENT "Codigo cifrado del usuario",
	userAccess VARCHAR(64) NOT NULL COMMENT "Alias de acceso",
	userPassword VARCHAR(256) NOT NULL COMMENT "Contrasena del usuario...cifrada",
	userName VARCHAR(64) NOT NULL COMMENT "Nombre del usuario",
	userLastName VARCHAR(64) DEFAULT "-" COMMENT "Apellido del usuario",
	userImage TEXT DEFAULT "-" COMMENT "Imagen de perfil del usuario",
	userAddress TEXT NOT NULL COMMENT "Direccion fisica del usuario",
	userMail VARCHAR(64) DEFAULT "-" COMMENT "Correo electronico del usuario",
	userPhone VARCHAR(15) NOT NULL COMMENT "Numero de telefono",
	userCard VARCHAR(64) NOT NULL DEFAULT '0000' COMMENT "Tarjeta de Empleado",
	userGender VARCHAR(12) NOT NULL COMMENT "Genero del usuario",
	userDocumentId VARCHAR(64) NOT NULL COMMENT "Documento de identidad del usuario",
	userBirthday DATE NOT NULL COMMENT "Fecha de cumpleanos del usuario",
	PRIMARY KEY (userId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla para almacenar los usuarios que tienen acceso a la plataforma de gestion.";

/*TABLA DE PROVEEDORES*/
CREATE TABLE providers(
	providerId INT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	establishmentName VARCHAR(128) NOT NULL COMMENT "Nombre del establecimiento",
	establishmentDirection TEXT COMMENT "Direccion del establecimiento",
	phoneNumber1 VARCHAR(10) NOT NULL COMMENT "Telefono1 del establecimiento",
	phoneNumber2 VARCHAR(10) COMMENT "Telefono2 del establecimiento",
	phoneNumber3 VARCHAR(10) COMMENT "Telefono3 del establecimiento",
	establishmentRNC VARCHAR(64) NOT NULL COMMENT "RNC de la localidad",
	geoLatitude FLOAT NOT NULL COMMENT "Latitud de la georeferencia",
	geoLongitude FLOAT NOT NULL COMMENT "Longitud de la georeferencia",
	establishmentCategory VARCHAR(64) COMMENT "Longitud de la georeferencia",
	establishmentImage VARCHAR(64) COMMENT "Imagen del establecimiento",
	establishmentSlogan VARCHAR(64) COMMENT "Imagen del establecimiento",
	establishmentEmail VARCHAR(64) COMMENT "Correo electronico del establecimiento",
	ownerName VARCHAR(128) NOT NULL COMMENT "Nombre del representante",
	ownerLastName VARCHAR(128) COMMENT "Apellido del representante",
	establishmentUrl VARCHAR(128) COMMENT "URL de la empresa",
	establishmentDescription VARCHAR(128) COMMENT "Descripcion de la empresa",
	PRIMARY KEY (providerId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla para almacenar los usuarios que tienen acceso a la plataforma de gestion.";

/*TABLA DE EMPRESAS ASOCIADAS*/
CREATE TABLE establishments(
	establishmentId VARCHAR(256) NOT NULL COMMENT "Id de la localidad",
	establishmentName VARCHAR(64) NOT NULL COMMENT "Nombre de la localidad",
	establishmentAddress TEXT NOT NULL COMMENT "Direccion de la empresa",
	establishmentPhone1 VARCHAR(64) NOT NULL COMMENT "Numero de contacto",
	establishmentyPhone2 VARCHAR(64) COMMENT "Numero de contacto",
	establishmentPhone3 VARCHAR(64) COMMENT "Numero de contacto",
	establishmentRNC VARCHAR(64) NOT NULL COMMENT "RNC de la localidad",
	geoLatitude FLOAT NOT NULL COMMENT "Latitud de la georeferencia",
	geoLongitude FLOAT NOT NULL COMMENT "Longitud de la georeferencia",
	establishmentCategory VARCHAR(64) NOT NULL COMMENT "Tipo de establecimiento comercial...TIENDO,COLMADO,PLAZA,ETC",
	establishmentLogo TEXT DEFAULT "-" COMMENT "Logo de la empresa",
	establishmentSlogan TEXT DEFAULT "-" COMMENT "Slogan de la empresa",
	establishmentCapital FLOAT DEFAULT 0 COMMENT "Capital inicial de la empresa",
	bossMail VARCHAR(64) COMMENT "Correo electronico del usuario",
	establishmentBossName VARCHAR(64) NOT NULL COMMENT "Nombre del dueno",
	establishmentBossLastName VARCHAR(64) COMMENT "Apellido del dueno",
	establishmentAnniversary DATE COMMENT "Fecha en que inauguro el establecimiento",
	establishmentURL TEXT DEFAULT "-" COMMENT "URL del establecimiento",
	bossDocumentId VARCHAR(64) NOT NULL COMMENT "Documento de identidad del usuario",
	dbPort SMALLINT(6) NOT NULL DEFAULT 5000 COMMENT "Puerto de la base de datos",
	dbName VARCHAR(64) NOT NULL DEFAULT "qssDB" COMMENT "Nombre de la base de datos",
	dbServer TEXT NOT NULL DEFAULT "localhost" COMMENT "Ruta del host"
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Informaciones basicas de las distintas empresas asociadas a la aplicacion";

ALTER TABLE establishments ADD PRIMARY KEY(establishmentId);

/*TABLA DE EMPRESAS Y ACCESOS*/
CREATE TABLE userAccess(
	establishmentId VARCHAR(256) NOT NULL COMMENT "Id de la localidad",
	userId VARCHAR(256) NOT NULL COMMENT "Codigo cifrado del usuario",
	userToken VARCHAR(64) NOT NULL COMMENT "Token para peticiones",
	userPrivilege VARCHAR(16) NOT NULL DEFAULT 'basic' COMMENT "Define el privilegio del usuario en el establecimiento administrador|basico",
    loginDate DATETIME NOT NULL COMMENT "Fecha de sesion",
    userState BOOLEAN NOT NULL DEFAULT 0 COMMENT "Estado de conexion del usuario",
	enableToSell SMALLINT NOT NULL COMMENT "Permiso para vender 1|0",
	enableToActions SMALLINT NOT NULL COMMENT "Bloqueo de las interacciones 1|0"
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Informaciones basicas de las distintas empresas asociadas a la aplicacion";

/*userId,establishmentId es la clave primaria compuesta...de esta forma no puedes repetir el mismo usuario en la misma tabla para una misma localidad*/
ALTER TABLE userAccess ADD PRIMARY KEY(userId, establishmentId);
ALTER TABLE userAccess ADD INDEX(establishmentId);
ALTER TABLE userAccess ADD INDEX(userId);
ALTER TABLE userAccess ADD FOREIGN KEY(establishmentId) REFERENCES establishments(establishmentId);
ALTER TABLE userAccess ADD FOREIGN KEY(userId) REFERENCES users(userId);

/*TABLA DE MODULOS DE ACCESO DE LA PLATAFORMA*/
CREATE TABLE modules(
	moduleId INT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	establishmentId VARCHAR(256) NOT NULL COMMENT "Id de la localidad",
	moduleName VARCHAR(64) NOT NULL COMMENT "Indica el nombre del modulo",
	moduleDescription TEXT DEFAULT '-' COMMENT "Descripcion del modulo",
	moduleIcon TEXT DEFAULT 'new.png' COMMENT "Icono del modulo",
	moduleState BOOLEAN NOT NULL DEFAULT 1 COMMENT "Indica si este modulo se esta utilizando o no",
	PRIMARY KEY (moduleId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla que contiene los distintos modulos por los que esta compuesta la aplicacion";

ALTER TABLE modules ADD INDEX(establishmentId);
ALTER TABLE modules ADD FOREIGN KEY(establishmentId) REFERENCES establishments(establishmentId);

/*TABLA DE PERMISOS*/
CREATE TABLE permisions(
	permisionId INT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	moduleId INT NOT NULL COMMENT "Id del modulo",
	establishmentId VARCHAR(256) NOT NULL COMMENT "Id de la localidad",
	userId VARCHAR(256) NOT NULL COMMENT "Codigo cifrado del usuario",
	PRIMARY KEY (permisionId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla que indica a que modulos tiene permisos un usuario";

ALTER TABLE permisions ADD INDEX(establishmentId);
ALTER TABLE permisions ADD INDEX(moduleId);
ALTER TABLE permisions ADD INDEX(userId);
ALTER TABLE permisions ADD FOREIGN KEY(establishmentId) REFERENCES establishments(establishmentId);
ALTER TABLE permisions ADD FOREIGN KEY(moduleId) REFERENCES modules(moduleId);
ALTER TABLE permisions ADD FOREIGN KEY(userId) REFERENCES users(userId);

/*TABLA DE NOMBRES DE PRODUCTOS Y MARCAS*/
CREATE TABLE products(
	barCode VARCHAR(128) NOT NULL COMMENT "Codigo de barras del producto",
	detailable BOOLEAN NOT NULL DEFAULT 0 COMMENT "Indica si el producto es detallable a credito o no.",
	productName VARCHAR(128) NOT NULL COMMENT "Nombre del producto",
	productMarc VARCHAR(64) NOT NULL COMMENT "Marca de empresa",
	productImage TEXT DEFAULT "-" COMMENT "Imagen o imagenes del articulo",
	productCategory VARCHAR(64) NOT NULL COMMENT "Tipo de producto(Mantenimiento,Legumbres,Carnes,Pescados,etc)",
	baseSellUnit VARCHAR(25) NOT NULL COMMENT "Unidad base de medida para la venta este producto",
	unitsByCredit FLOAT NOT NULL COMMENT "Cantidad de unidades que se despachan de acuerdo a 1 unidad monetaria.Por ejemplo, por 1 peso se despachan 2 libras,etc...",
	keywords TEXT NOT NULL COMMENT "Palabras claves relacionados al producto",
	PRIMARY KEY (barCode)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla contenedora de los nombres de productos que se despachan";


/*TABLA DE DETALLES*/
CREATE TABLE details(
	productDetailId INT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	barCode VARCHAR(128) NOT NULL COMMENT "Codigo de barras del producto",
	productMarc VARCHAR(64) NOT NULL COMMENT "Marca del producto",
	productCategory VARCHAR(64) NOT NULL COMMENT "Tipo de producto(Mantenimiento,Legumbres,Carnes,Pescados,etc)",
	productName VARCHAR(128) NOT NULL COMMENT "Nombre del producto",
	productSize VARCHAR(64) NOT NULL COMMENT "Estilo o tamano del producto por ejemplo Caja Grande,640ml,2lt,Cajetilla,etc",
	productDescription TEXT NOT NULL COMMENT "Descripcion del articulo, forma,sabor,color, etc",
	detailEnabled BOOLEAN NOT NULL DEFAULT 1 COMMENT "Si se sigue utilizando o no esta forma",
	contentUnits FLOAT NOT NULL COMMENT "Cantidad de unidades base que tiene la forma",
	sellFormPrice FLOAT NOT NULL COMMENT "Precio de venta de la forma total",
	minAmountAdvisor FLOAT NOT NULL COMMENT "Cantidad minima existente para avisar que debe rebastecerse",
	establishmentId VARCHAR(64) NOT NULL COMMENT "Id de la localidad",
	PRIMARY KEY (productDetailId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Detalla las distintas formas de presentacion de un producto bajo un mismo ID";

ALTER TABLE details ADD INDEX(barCode);
ALTER TABLE details ADD FOREIGN KEY(barCode) REFERENCES products(barCode);

/*TABLA DE EXISTENCIAS*/
CREATE TABLE stocks(
	stockId BIGINT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	groupId VARCHAR(128) COMMENT "Codigo del LOTE, es un codigo que se genera con el stockId&timestamp&barCode&establishmentId",
	productDetailId INT NOT NULL COMMENT "Forma de compra del articulo(Unidad,Credito,Libras,Litros).Sirve para saber en que forma compraste los articulos y para determinar un estimado de la cantidad existente cuando se hace el TO DO",
	barCode VARCHAR(128) NOT NULL COMMENT "Codigo de barras del producto",
	inputDate DATETIME COMMENT "Fecha de ingreso",
	buyPriceByUnit FLOAT NOT NULL COMMENT "Precio de compra por unidad de medida base",
	totalAmount BIGINT NOT NULL COMMENT "Monto total de existencias en este lote expresado en la unidad de medida base",
	establishmentId VARCHAR(64) NOT NULL COMMENT "Id de la localidad",
	PRIMARY KEY (stockId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla contenedora de los productos que se comercializan en la empresa";

ALTER TABLE stocks ADD INDEX(barCode);
ALTER TABLE stocks ADD INDEX(productDetailId);
ALTER TABLE stocks ADD FOREIGN KEY(barCode) REFERENCES products(barCode);
ALTER TABLE stocks ADD FOREIGN KEY(productDetailId) REFERENCES details(productDetailId);

/*TABLA DE FAVORITOS*/
CREATE TABLE favorites(
	favoriteId INT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	productDetailId INT NOT NULL COMMENT "Forma de compra del articulo(Unidad,Credito,Libras,Litros).",
	userId VARCHAR(256) NOT NULL COMMENT "Id del usuario que establecio el producto",
	establishmentId VARCHAR(64) NOT NULL COMMENT "Id de la localidad",
	PRIMARY KEY (favoriteId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Table que contiene los productos favoritos de un usuario en la empresa";

ALTER TABLE favorites ADD INDEX(productDetailId);
ALTER TABLE favorites ADD FOREIGN KEY(productDetailId) REFERENCES details(productDetailId);

/*TABLA DE VENTAS*/
CREATE TABLE sales(
	saleId BIGINT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	parentId BIGINT NOT NULL COMMENT "Factura asociada, sirve para enlazar la factura a devoluciones.Es 0 por defecto.",
	userId VARCHAR(256) NOT NULL COMMENT "Id del vendedor que efectuo la venta",
	clientId VARCHAR(64) NOT NULL COMMENT "Id del cliente",
	ticketId VARCHAR(64) NOT NULL COMMENT "Id de la venta(Se repite este codigo para todos los articulos asociados)",
	barCode VARCHAR(128) NOT NULL COMMENT "Codigo de barras del producto",
	productName VARCHAR(128) NOT NULL COMMENT "Nombre del producto",
	productDetailId INT NOT NULL COMMENT "Forma de venta del articulo(Unidad,Credito,Libras,Litros).Sirve para saber en que forma compraste los articulos y para determinar un estimado de la cantidad existente cuando se hace el TO DO",
	productQuantity VARCHAR(64) NOT NULL COMMENT "Monto que se vendio del articulo",
	buyPrice FLOAT NOT NULL COMMENT "Precio de compra",
	sellPrice FLOAT NOT NULL COMMENT "Precio de venta",
	sellDate DATETIME COMMENT "Fecha de salida",
	productCategory VARCHAR(64) NOT NULL COMMENT "Tipo de producto(Mantenimiento,Legumbres,Carnes,Pescados,etc)",
	paymentMethod VARCHAR(15) NOT NULL COMMENT "Tarjeta,Credito,Efectivo,Abono",
	payStatus SMALLINT NOT NULL COMMENT "Estado del pago (1 o 0)",
	establishmentId VARCHAR(64) NOT NULL COMMENT "Id de la localidad",
	PRIMARY KEY (saleId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla que contiene las ventas efectuadas a lo largo del tiempo";

ALTER TABLE sales ADD INDEX(barCode);
ALTER TABLE sales ADD FOREIGN KEY(barCode) REFERENCES products(barCode);

/*TABLA DE FALLAS - SON GENERADOS POR LOS EMPLEADOS Y ADMINISTRADORES COMO SI FUERA UNA VENTA PERO SE INDICA COMO UNA PERDIDA PARA EL ESTABLECIMIENTO*/
CREATE TABLE fails(
	failId INT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	userId VARCHAR(256) NOT NULL COMMENT "Id del vendedor al que le ocurrio el evento",
	barCode VARCHAR(128) NOT NULL COMMENT "Codigo de barras del producto",
	productName VARCHAR(128) NOT NULL COMMENT "Nombre del producto",
	productDetailId INT NOT NULL COMMENT "Forma de venta del articulo(Unidad,Credito,Libras,Litros).Sirve para saber en que forma compraste los articulos y para determinar un estimado de la cantidad existente cuando se hace el TO DO",
	productQuantity VARCHAR(64) NOT NULL COMMENT "Monto que se vendio del articulo",
	productCategory VARCHAR(64) NOT NULL COMMENT "Tipo de producto(Mantenimiento,Legumbres,Carnes,Pescados,etc)",
	failDescription TEXT NOT NULL COMMENT "Una breve descripcion o detalle del evento ocurrido",
	failDate DATE COMMENT "Fecha del incidente",
	failImage VARCHAR(128) COMMENT "Imagen del evento",
	establishmentId VARCHAR(64) NOT NULL COMMENT "Id de la localidad",
	PRIMARY KEY (failId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Gastos que se pagan con las mismas ganancias y/o capital de la empresa";

ALTER TABLE fails ADD INDEX(productDetailId);
ALTER TABLE fails ADD FOREIGN KEY(productDetailId) REFERENCES details(productDetailId);

/*TABLA DE CLIENTES*/
CREATE TABLE clients(
	clientId VARCHAR(64) NOT NULL COMMENT "Id del cliente",
	userDocumentId VARCHAR(64) NOT NULL COMMENT "Documento de identidad",
	userName VARCHAR(64) NOT NULL COMMENT "Nombre del Usuario",
	userLastName VARCHAR(64) NOT NULL COMMENT "Apellido del usuario",
	userPassword VARCHAR(256) NOT NULL COMMENT "Contrasena del usuario...cifrada",
	userAddress TEXT NOT NULL COMMENT "Direccion del usuario",
	userImage TEXT DEFAULT "-" COMMENT "Imagen de perfil del usuario",
	userGeolocation VARCHAR(128) NOT NULL COMMENT "Georeferencia del hogar",
	userPhone VARCHAR(25) NOT NULL COMMENT "Numero de contacto",
	userMail VARCHAR(64) NOT NULL COMMENT "Correo electronico del usuario",
	userGender VARCHAR(12) NOT NULL COMMENT "Genero del usuario",
	userBirthday DATE NOT NULL COMMENT "Fecha de Cumpleanos",
	userQrCode TEXT NOT NULL COMMENT "Codigo QR del usuario"
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Listado de clientes asociados";

ALTER TABLE clients ADD PRIMARY KEY(clientId);
/*Agrega un cliente generico*/
INSERT INTO clients (clientId, userDocumentId, userName, userLastName, userAddress, userPhone, userMail, userGender, userBirthday, userQrCode, userBarCode) VALUES ('0', '0', 'Generico', 'Generico', '-', '000-000-0000', 'support@gmail.com', 'Generico', '2001-01-01', '0', '0');

/*TABLA DE FACTURAS*/
CREATE TABLE tickets(
	ticketId VARCHAR(64) NOT NULL COMMENT "Id de la factura",
	userId VARCHAR(256) NOT NULL COMMENT "Id del usuario que efectuo la venta",
	sellDate DATETIME COMMENT "Fecha de la venta",
	clientId VARCHAR(64) NOT NULL COMMENT "Id del cliente",
	productsDetails TEXT NOT NULL COMMENT "Contenido de las factura en HTML",
	numArticles INT COMMENT "Numero de articulos",
	amount FLOAT NOT NULL COMMENT "monto de la factura",
	amountPayed FLOAT COMMENT "Dinero pagado por el cliente",
	amountToReturn FLOAT COMMENT "Cantidad a devolver",
	itbis FLOAT COMMENT "ITBIS",
	ticketStatus SMALLINT COMMENT "Estado de la factura(Cancelada,Activa)",
	establishmentId VARCHAR(64) NOT NULL COMMENT "Id de la localidad"
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Facturas generadas en la empresa";

ALTER TABLE tickets ADD PRIMARY KEY(ticketId);
ALTER TABLE tickets ADD INDEX(userId);
ALTER TABLE tickets ADD INDEX(clientId);
ALTER TABLE tickets ADD FOREIGN KEY(userId) REFERENCES users(userId);
ALTER TABLE tickets ADD FOREIGN KEY(clientId) REFERENCES clients(clientId);

/*TABLA DE EVENTOS - SE GENERAN DE FORMA AUTOMATICA*/
CREATE TABLE events(
	eventId BIGINT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	userId VARCHAR(256) NOT NULL COMMENT "Id del usuario que hizo activa el evento",
	clientId VARCHAR(64) COMMENT "Id del cliente, siempre que el evento haya incluido accion de un cliente",
	eventDate DATETIME COMMENT "Fecha del evento",
	eventType VARCHAR(64) COMMENT "Tipo de evento especifico",
	eventAction VARCHAR(64) COMMENT "Accion que se ejecuto",
	eventDescription TEXT COMMENT "Descripcion del evento",
	establishmentId VARCHAR(64) NOT NULL COMMENT "Id de la localidad",
	PRIMARY KEY (eventId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla para registrar eventos ocurridos durante todo el proceso de venta y gestion.";

ALTER TABLE events ADD INDEX(userId);
/*No permite agregar un usuario que no sea de una localidad existente*/
ALTER TABLE events ADD FOREIGN KEY(userId) REFERENCES users(userId);

/*Table de pedidos*/
CREATE TABLE querys(
	queryId BIGINT NOT NULL AUTO_INCREMENT COMMENT "Id incremental",
	userId VARCHAR(256) NOT NULL COMMENT "Id del usuario que solicito el pedido",
	queryDateQuered DATETIME COMMENT "Fecha de solicitud",
	queryDateAdquired DATETIME COMMENT "Fecha de recepcion",
	status BOOLEAN NOT NULL DEFAULT 0 COMMENT "Estado del pedido(1|0 recibido|pendiente)",
	barCode VARCHAR(128) NOT NULL COMMENT "Codigo de barras del producto",
	productDetailId INT NOT NULL COMMENT "Forma de venta del articulo(Unidad,Credito,Libras,Litros).",
	buyPriceByUnit FLOAT NOT NULL COMMENT "Precio de compra por unidad de medida base",
	totalAmount BIGINT NOT NULL COMMENT "Monto total de existencias en este lote expresado en la unidad de medida base",
	establishmentId VARCHAR(64) NOT NULL COMMENT "Id de la localidad",
	PRIMARY KEY (queryId)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT="Tabla para registrar los pedidos. TO DO";

ALTER TABLE querys ADD INDEX(userId);
ALTER TABLE querys ADD INDEX(productDetailId);
ALTER TABLE querys ADD FOREIGN KEY(userId) REFERENCES users(userId);
ALTER TABLE querys ADD FOREIGN KEY(productDetailId) REFERENCES details(productDetailId);

COMMIT;
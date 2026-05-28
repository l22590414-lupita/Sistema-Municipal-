CREATE DATABASE IF NOT EXISTS sistema_municipal;
USE sistema_municipal;

DROP TABLE IF EXISTS solicitudes;
DROP TABLE IF EXISTS usuarios;
DROP TABLE IF EXISTS ciudadanos;
DROP TABLE IF EXISTS departamentos;

-- =========================
-- TABLA CIUDADANOS
-- =========================
CREATE TABLE ciudadanos (
  id_ciudadano INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  telefono VARCHAR(20),
  direccion VARCHAR(200)
);

INSERT INTO ciudadanos VALUES
(1,'lupita','12343','ddwds'),
(2,'juan david','1234','Angela Peralta'),
(3,'juanito','12343','ddwds'),
(4,'Perla','12343','ddwds'),
(5,'lupita','12343','ddwds'),
(6,'juan david','1234','Angela Peralta'),
(7,'lupita','12343','ddwds'),
(8,'Oscar Alberto ','4444413','San Juan del Rio'),
(9,'Osc','12343','San Juan del Rio'),
(10,'Osc','12343','San Juan del Rio'),
(11,'Maria Guadalupe','12343','Ezequiel Montes'),
(12,'Amanda','44411134t','Cadereyta'),
(13,'Jesus','1111','Queretaro');

-- =========================
-- TABLA DEPARTAMENTOS
-- =========================
CREATE TABLE departamentos (
  id_departamento INT AUTO_INCREMENT PRIMARY KEY,
  nombre_departamento VARCHAR(100)
);

INSERT INTO departamentos VALUES
(1,'Servicios Municipales'),
(2,'Desarrollo Urbano'),
(3,'Presidencia'),
(4,'Desarrollo Social');

-- =========================
-- TABLA SOLICITUDES
-- =========================
CREATE TABLE solicitudes (
  id_solicitud INT AUTO_INCREMENT PRIMARY KEY,
  folio VARCHAR(100),
  tipo VARCHAR(100),
  descripcion TEXT,
  estado VARCHAR(50),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  derivadaDe INT,
  id_ciudadano INT,
  id_departamento INT,

  CONSTRAINT fk_solicitud_ciudadano
    FOREIGN KEY (id_ciudadano)
    REFERENCES ciudadanos(id_ciudadano),

  CONSTRAINT fk_solicitud_departamento
    FOREIGN KEY (id_departamento)
    REFERENCES departamentos(id_departamento)
);

INSERT INTO solicitudes VALUES
(1,'SOL-2026-8926',NULL,'ddd',NULL,'2026-05-21 00:29:08',NULL,NULL,NULL),
(2,'SOL-2026-9973','agua','sssd','En proceso','2026-05-21 00:34:27',NULL,1,1),
(6,'SOL-2026-5550','uso_suelo','1234','Pendiente','2026-05-21 01:54:24',NULL,5,NULL),
(7,'SOL-2026-4946','uso_suelo','123','Pendiente','2026-05-21 01:59:47',NULL,6,4),
(9,'SOL-2026-5076','bache','ay un bavhe','Pendiente','2026-05-21 21:22:04',NULL,10,1),
(10,'SOL-2026-0329','luz','no tengo luz','Finalizado','2026-05-21 21:45:16',NULL,11,1),
(11,'SOL-2026-2534','alcantarillado','ay basura','En proceso','2026-05-26 20:29:47',NULL,12,1),
(12,'SOL-2026-1718','basura','Q ya varios q pasan','Finalizado','2026-05-26 22:02:53',NULL,13,1);

-- =========================
-- TABLA USUARIOS
-- =========================
CREATE TABLE usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  usuario VARCHAR(100),
  password VARCHAR(100),
  rol VARCHAR(50),
  id_departamento INT,

  CONSTRAINT fk_usuario_departamento
    FOREIGN KEY (id_departamento)
    REFERENCES departamentos(id_departamento)
);

INSERT INTO usuarios VALUES
(1,'lupita','12345','admin',3),
(2,'servicios','123','usuario',1),
(3,'urbano','123','usuario',2),
(4,'social','123','usuario',4);
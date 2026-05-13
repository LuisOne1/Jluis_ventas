-- CREAR BASE DE DATOS
CREATE DATABASE IF NOT EXISTS `luis_tienda`;
USE `luis_tienda`;

-- =========================
-- TABLA CATEGORIAS
-- =========================
CREATE TABLE categorias (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT
);

-- =========================
-- TABLA PRODUCTOS
-- =========================
CREATE TABLE productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    id_categoria INT NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,

    CONSTRAINT fk_categoria_productos
    FOREIGN KEY (id_categoria)
    REFERENCES categorias(id_categoria)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- =========================
-- INSERTAR DATOS CATEGORIAS
-- =========================
INSERT INTO categorias (nombre, descripcion) VALUES
('Tecnología', 'Dispositivos electrónicos, computadoras y accesorios'),
('Hogar', 'Muebles, decoración y artículos de cocina');

-- =========================
-- INSERTAR DATOS PRODUCTOS
-- =========================
INSERT INTO productos (id_categoria, nombre, precio, stock) VALUES
(1, 'Laptop Gamer Pro', 1250.00, 11),
(2, 'Cafetera Expreso', 86.00, 30);

-- =========================
-- CONSULTAS DE PRUEBA
-- =========================

-- VER CATEGORIAS
SELECT * FROM categorias;

-- VER PRODUCTOS
SELECT * FROM productos;

-- MOSTRAR PRODUCTOS CON SU CATEGORIA
SELECT 
    p.id_producto,
    p.nombre AS producto,
    p.precio,
    p.stock,
    c.nombre AS categoria
FROM productos p
INNER JOIN categorias c
ON p.id_categoria = c.id_categoria;
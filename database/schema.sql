-- Seleccione primero en phpMyAdmin la base creada en Hostinger y luego importe este archivo.
CREATE TABLE IF NOT EXISTS productos (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(120) NOT NULL,
  descripcion VARCHAR(500) NULL,
  codigo VARCHAR(50) NOT NULL,
  costo DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  precio DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  stock INT NOT NULL DEFAULT 0,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_productos_codigo (codigo),
  CHECK (costo >= 0), CHECK (precio >= 0), CHECK (stock >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO productos(nombre,descripcion,codigo,costo,precio,stock) VALUES
('Yerba Mate 500g','Producto de demostración','YERBA500',12000,15500,20),
('Café 250g','Producto de demostración','CAFE250',22000,28500,10);

-- ── CREAR TABLA ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS campanas (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  correo   VARCHAR(100) NOT NULL,
  campana  VARCHAR(200) NOT NULL,
  estado   ENUM('pago','resena','publicacion','listo','sin') NOT NULL DEFAULT 'sin',
  nota     TEXT DEFAULT '',
  archived TINYINT(1) NOT NULL DEFAULT 0,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ── DATOS INICIALES ───────────────────────────────────────────────────────────
INSERT INTO campanas (correo, campana, estado, nota, archived) VALUES
-- jazminthecat
('jazminthecat', 'Revitalif',              'pago',        '',                          0),
('jazminthecat', 'Jars Antiimperfecciones','pago',        '',                          0),
('jazminthecat', 'Jars Antiedad',          'resena',      '📅 Revisar reseña 10 marzo',0),
('jazminthecat', 'Jars Antimanchas',       'publicacion', '🛒 Reseña Walmart',         0),
('jazminthecat', 'Infalible Cushion',      'resena',      '',                          0),
('jazminthecat', 'Kit Borrador',           'pago',        '',                          0),
-- afersz
('afersz', 'Colosal Bubble',   'resena', '', 0),
('afersz', 'Revitalif',        'resena', '', 0),
('afersz', 'Colosal Bubble #2','resena', '', 0),
-- haruhi
('haruhi', 'Elvive',        'resena', '', 0),
('haruhi', 'Colosal Bubble', 'resena', '', 0),
('haruhi', 'Teddy Nudes',    'resena', '', 0),
('haruhi', 'Flex Powder',    'pago',   '', 0),
('haruhi', 'Revitalif',      'resena', '', 0),
('haruhi', 'Jelly Job',      'pago',   '', 0),
('haruhi', 'Flex Powder #2', 'resena', '', 0),
-- neko
('neko', 'Surreal',  'sin', '', 0),
('neko', 'Firework', 'sin', '', 0),
('neko', 'Skyhigh',  'sin', '', 0);

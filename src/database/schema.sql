CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    image VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    likes INT DEFAULT 0,
    tags VARCHAR(255),
    is_featured BOOLEAN DEFAULT FALSE,
    location VARCHAR(100)
);

INSERT INTO posts (name, message, image, likes, tags, is_featured, location) VALUES
('Maria', 'Amei esse show!', 'https://billboard.com.br/wp-content/uploads/2024/05/IMG_3206-3-scaled.jpg', 10, 'show,fan', TRUE, 'São Paulo'),
('Lucas', 'Muito legal!', 'https://fielmanchete.com/storage/media-items/images/2025/04/luan-santana-expobento_20250415052405.webp', 5, 'evento,música', FALSE, 'Rio de Janeiro'),
('Carla', 'Super recomendo!', 'https://portalpopline.com.br/wp-content/uploads/2021/12/Luan-Santana-3.jpg', 7, 'música,festa', FALSE, 'Belo Horizonte'),
('Pedro', 'Que vibe incrível!', 'https://ppnewsfb.com.br/wp-content/uploads/2024/03/luan-03.jpg', 15, 'show,diversão', TRUE, 'Curitiba'),
('Ana', 'Não posso perder o próximo!', 'https://web.portalsucesso.com.br/wp-content/uploads/2022/02/luan-santana-abalo-emocional.png', 8, 'evento,fã', FALSE, 'Fortaleza'),
('João', 'Top demais!', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSup7P7I0ua5VYZfShX7q7KDO_dIsGsHTysbA&s', 12, 'show,música', TRUE, 'Porto Alegre'),
('Beatriz', 'Melhor experiência!', 'https://ofuxico.com.br/wp-content/uploads/2023/08/luan-santana-show-coroa-de-rei.jpg', 20, 'fan,evento', TRUE, 'Salvador');



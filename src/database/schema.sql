
CREATE DATABASE novosversos;


\c novosversos;


CREATE TABLE news (
    id SERIAL PRIMARY KEY,
    image TEXT,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255),
    content TEXT NOT NULL,
    author VARCHAR(100) NOT NULL,
    date DATE NOT NULL DEFAULT CURRENT_DATE
);

INSERT INTO news (image, title, subtitle, content, author, date)
VALUES

('https://example.com/luan-lisboa.jpg', 'Luan Santana inicia turnê internacional em Lisboa', 'Shows esgotados e público de 80 mil pessoas', 'Luan Santana iniciou sua turnê internacional "Ao Vivo na Lua" em Lisboa, com quatro apresentações esgotadas entre 21 e 24 de agosto de 2025.', 'Assessoria de Imprensa', '2025-08-21'),
('https://example.com/luan-madrid.jpg', 'Luan Santana se apresenta em Madri', 'Primeira vez na capital espanhola', 'Em 30 de outubro de 2025, Luan Santana se apresentou em Madri, marcando sua estreia na capital espanhola.', 'Equipe Luan Santana', '2025-10-30'),
('https://example.com/luan-paris.jpg', 'Luan Santana leva sua turnê para Paris', 'Show lotado no Zenith Paris', 'No dia 31 de outubro de 2025, Luan Santana se apresentou em Paris, encantando o público francês com seu repertório.', 'Assessoria de Imprensa', '2025-10-31'),
('https://example.com/luan-genebra.jpg', 'Luan Santana se apresenta em Genebra', 'Show emocionante na Suíça', 'Em 1º de novembro de 2025, Luan Santana levou sua música sertaneja ao público suíço em Genebra.', 'Equipe Luan Santana', '2025-11-01'),
('https://example.com/luan-londres.jpg', 'Luan Santana encerra turnê em Londres', 'Show histórico na OVO Arena Wembley', 'No dia 2 de novembro de 2025, Luan Santana realizou um show em Londres, encerrando sua turnê internacional com chave de ouro.', 'Assessoria de Imprensa', '2025-11-02'),
('https://example.com/luan-paulínia.jpg', 'Luan Santana lota Festa do Peão de Paulínia 2025', 'Ingressos esgotados e performance impactante', 'Na Festa do Peão de Paulínia 2025, Luan Santana arrastou multidão, com ingressos VIP esgotados e apresentação marcante.', 'News Luan Santana', '2025-04-15'),
('https://example.com/luan-caldas.jpg', 'Luan Santana confirmado no Caldas Country Festival', 'Última etapa do Circuito Sertanejo de 2025', 'Luan Santana foi confirmado para se apresentar na etapa final do Circuito Sertanejo 2025, o Caldas Country Festival, que acontecerá em Caldas Novas (GO).', 'Gshow / Globo', '2025-11-01'),
('https://example.com/luan-farraial.jpg', 'Luan Santana confirmado no Farraial 2025 em São Paulo', 'Evento acontece em 16 de agosto com diversos artistas', 'O cantor Luan Santana foi confirmado no lineup do Farraial 2025, festival que ocorrerá em São Paulo no dia 16 de agosto, ao lado de nomes como Ana Castela, Simone Mendes e Belo.', 'SBT News', '2025-08-15'),
('https://example.com/luan-pacaembu.jpg', 'Luan Santana se apresenta no Pacaembu em São Paulo', 'Show histórico na reabertura do estádio', 'Luan Santana foi um dos artistas escolhidos para se apresentar na reabertura do estádio do Pacaembu, em São Paulo, no dia 29 de março de 2025.', 'Assessoria de Imprensa', '2025-03-29'),
('https://example.com/luan-itu.jpg', 'Luan Santana se apresenta no Rodeio de Itu', 'Show emocionante para milhares de fãs', 'Em 6 de setembro de 2025, Luan Santana se apresentou no Rodeio de Itu, encantando milhares de fãs com sua performance.', 'Equipe Luan Santana', '2025-09-06'),
('https://example.com/luan-itaqua.jpg', 'Luan Santana no Itaquá Rodeio Fest', 'Show lotado em Itaquaquecetuba', 'No dia 7 de setembro de 2025, Luan Santana se apresentou no Itaquá Rodeio Fest, em Itaquaquecetuba, com ingressos esgotados.', 'Assessoria de Imprensa', '2025-09-07'),
('https://example.com/luan-uberlandia.jpg', 'Luan Santana se apresenta em Uberlândia', 'Show emocionante no Camaru', 'Em 5 de setembro de 2025, Luan Santana se apresentou no Camaru, em Uberlândia, emocionando o público com seus sucessos.', 'Equipe Luan Santana', '2025-09-05'),
('https://example.com/luan-itu.jpg', 'Luan Santana no Rodeio de Itu', 'Show inesquecível para os fãs', 'Em 6 de setembro de 2025, Luan Santana se apresentou no Rodeio de Itu, proporcionando uma noite inesquecível para os fãs.', 'Assessoria de Imprensa', '2025-09-06'),
('https://example.com/luan-itaqua.jpg', 'Luan Santana no Itaquá Rodeio Fest', 'Show lotado em Itaquaquecetuba', 'No dia 7 de setembro de 2025, Luan Santana se apresentou no Itaquá Rodeio Fest, em Itaquaquecetuba, com ingressos esgotados.', 'Equipe Luan Santana', '2025-09-07'),
('https://example.com/luan-uberlandia.jpg', 'Luan Santana se apresenta em Uberlândia', 'Show emocionante no Camaru', 'Em 5 de setembro de 2025, Luan Santana se apresentou no Camaru, em Uberlândia, emocionando o público com seus sucessos.', 'Assessoria de Imprensa', '2025-09-05'),
('https://example.com/luan-itu.jpg', 'Luan Santana no Rodeio de Itu', 'Show inesquecível para os fãs', 'Em 6 de setembro de 2025, Luan Santana se apresentou no Rodeio de Itu, proporcionando uma noite inesquecível para os fãs.', 'Assessoria de Imprensa', '2025-09-06');
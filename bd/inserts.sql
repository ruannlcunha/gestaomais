INSERT INTO usuario
(nome, cpf, email, senha, "role")
VALUES ('Administrador', '00000000000', 'adm', '$2b$10$QHkvX2UaQbW5uB6pb74OteybqoykqfUcJPtfTfFt1XHmZZ1CNxYYG', 'ADM');

INSERT INTO usuario
(nome, cpf, email, senha)
VALUES ('João da Silva', '01234567890', 'joao@mail.com', '$2b$10$QHkvX2UaQbW5uB6pb74OteybqoykqfUcJPtfTfFt1XHmZZ1CNxYYG');

INSERT INTO turma
(nome, descricao, dia_cobranca, dia_vencimento, mensalidade_valor, matricula_valor)
VALUES ('Vôlei Iniciante (Quarta)', 'Quarta-feira às 20h no ginásio São Alfredo.', 1, 30, 99.99, 39.90);

INSERT INTO matricula
(usuario_id, turma_id)
VALUES (2, 1);

INSERT INTO mensalidade
(matricula_id, data_inicio, data_fim, valor)
VALUES (1, '2026-12-01 00:00:00', '2026-12-30 00:00:00', 99.99);

INSERT INTO mensalidade
(matricula_id, data_inicio, data_fim, valor)
VALUES (1, '2026-11-01 00:00:00', '2026-11-30 00:00:00', 99.99);

INSERT INTO mensalidade
(matricula_id, data_inicio, data_fim, valor, pago)
VALUES (1, '2026-10-01 00:00:00', '2026-10-30 00:00:00', 99.99, true);
INSERT INTO pagamento
(mensalidade_id, comprovante, data_pagamento)
VALUES (3, '2026-10-15-010101010100101010101001', '2026-10-15 00:00:00');
UPDATE mensalidade SET pagamento_id = 1 WHERE id = 3;

INSERT INTO mensalidade
(matricula_id, data_inicio, data_fim, valor, pago)
VALUES (1, '2026-09-01 00:00:00', '2026-09-30 00:00:00', 99.99, true);
INSERT INTO pagamento
(mensalidade_id, comprovante, data_pagamento)
VALUES (4, '2026-09-15-010101010100101010101001', '2026-09-15 00:00:00');
UPDATE mensalidade SET pagamento_id = 2 WHERE id = 4;

INSERT INTO mensalidade
(matricula_id, data_inicio, data_fim, valor, pago)
VALUES (1, '2026-08-01 00:00:00', '2026-08-30 00:00:00', 99.99, true);
INSERT INTO pagamento
(mensalidade_id, comprovante, data_pagamento)
VALUES (5, '2026-08-15-010101010100101010101001', '2026-08-15 00:00:00');
UPDATE mensalidade SET pagamento_id = 3 WHERE id = 5;

INSERT INTO mensalidade
(matricula_id, data_inicio, data_fim, valor, pago)
VALUES (1, '2026-07-05 00:00:00', '2026-07-30 00:00:00', 99.99, true);
INSERT INTO pagamento
(mensalidade_id, comprovante, data_pagamento)
VALUES (6, '2026-07-15-010101010100101010101001', '2026-07-15 00:00:00');
UPDATE mensalidade SET pagamento_id = 4 WHERE id = 6;

INSERT INTO mensalidade
(matricula_id, data_inicio, data_fim, valor, pago, is_matricula)
VALUES (1, '2026-07-05 00:00:00', '2026-07-30 00:00:00', 99.99, true, true);
INSERT INTO pagamento
(mensalidade_id, comprovante, data_pagamento)
VALUES (7, '2026-07-08-010101010100101010101001', '2026-07-08 00:00:00');
UPDATE mensalidade SET pagamento_id = 5 WHERE id = 7;

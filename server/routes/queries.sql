SELECT
    c.name AS customer,
    r.name AS recipient
FROM transfers t
JOIN customers c ON c.id = t.customer_id
JOIN recipients r ON r.id = t.recipient_id
WHERE t.status = 'PENDING'
AND t.created_at <= datetime('now', '-1 hour');


SELECT
    c.name,
    SUM(t.amount) AS total_amount,
    SUM(t.fee) AS total_fee
FROM transfers t
JOIN customers c
    ON c.id = t.customer_id
GROUP BY c.id, c.name
ORDER BY total_amount DESC;


SELECT c.name
FROM customers c
LEFT JOIN transfers t
    ON c.id = t.customer_id
WHERE t.id IS NULL;
SELECT t.customer, t.recipient FROM transfers t WHERE t.status = "PENDING" AND t.created_at - CURRENT_TIMESTAMP() > 1 hour;



SELECT total(t.amount) as total_amount, total(t.fee) as total_fee, t.customer FROM transfers t GROUP BY total(t.amount), total(t.fee) ORDER BY total(t.amount), total(t.fee) DESC;




SELECT name FROM customers c WHERE c.name NOT IN (SELECT t.customer FROM transfers t);
function calculate_fee (amount) {
    const fee = amount * 0.03; // 3% fee
        if (fee < 2.00) {
            const fee = 2.00;
        }
    }

    calculate_fee();

module.exports = {
    calculate_fee
};
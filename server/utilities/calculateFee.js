function calculate_fee(amount) {
    let fee = amount * 0.03;

    if (fee < 2.00) {
        fee = 2.00;
    }

    return Number(fee.toFixed(2));
}

module.exports = calculate_fee;

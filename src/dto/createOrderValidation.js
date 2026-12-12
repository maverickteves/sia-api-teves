function validateCreateOrder(payload) {
    const errors = [];
    const order = payload || {};

    if (!order.customerId) {
        errors.push('customerId is required');
    }

    if (!Array.isArray(order.items) || order.items.length === 0) {
        errors.push('At least one item is required');
    }

    if (Array.isArray(order.items)) {
        order.items.forEach((item, index) => {
            if (!item || !item.itemId) {
                errors.push(`Item ${index + 1}: itemId is required`);
            }

            if (!item || !Number.isInteger(item.quantity) || item.quantity <= 0) {
                errors.push(`Item ${index + 1}: quantity must be a positive integer.`);
            }
        });
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

module.exports = {
    validateCreateOrder
};

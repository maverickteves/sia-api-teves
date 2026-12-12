function validateCreateOrder(payload) {
    const errors =[];


    if (!payload.customerId){
        errors.push("customerId is required");
    }


    if (!Array.isArray(payload.items) || payload.items.length === 0){
        errors.push("At least one item is required");
    }


    if (Array.isArray(payload.items)){
        payload.items.forEach((item,index)=>{
            if (!item.itemId){
                errors.push(`Item ${index+1}: itemId is required`);
            }


            if (!Number.isInteger(item.quantity) || item.quantity <=0){
                errors.push(`Item ${index +1}: quantity must be a positive integer.`);
            }
        });
    }

    return { isValid: errors.length === 0, 
    errors,
    };
}

module.exports = require('./createOrderValidation');
const supabase = require('../config/supabaseClient');

async function getAllOrders() {
    const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: true });

    if (error) {
        throw error;
    }

    return data;
}

async function getOrderById(orderId) {
    const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            return null;
        }
        throw error;
    }

    return data;
}

async function createOrder(order) {
    const { data, error } = await supabase
        .from('orders')
        .insert(order)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
}

module.exports = {
    getAllOrders,
    getOrderById,
    createOrder
};

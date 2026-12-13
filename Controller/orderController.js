
import database from "../Db/database.js";

const orders = database.orders;
const users = database.users;
const products = database.products;
const orderItems = database.order_items;

// Get all orders + order items + customer who ordered
export const getAllOrders = (req, res) => {

    const allOrders = orders.map((order) => {

        // Customer who placed the order
        const customer = users.find(
            (u) => u.id === order.user_id
        );

        // Get order items and their products
        const items = orderItems
            .filter((item) => item.order_id === order.id)
            .map((item) => {

                const product = products.find(
                    (p) => p.id === item.product_id
                );

                return {
                    ...item,
                    product
                };
            });

        return {
            ...order,
            customer,
            items
        };
    });

    return res.json({
        count: allOrders.length,
        orders: allOrders
    });
};

// Get all orders from a specific customer
export const customerOrders = (req, res) => {

    const { id } = req.params;

    const allCustomerOrders = orders.filter(
        (o) => o.user_id === Number(id)
    );

    return res.json(allCustomerOrders);
};

function fetchOrderHistory() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const orders = [
                { orderId: 101, product: "Laptop", price: 50000 },
                { orderId: 102, product: "Mobile", price: 20000 },
                { orderId: 103, product: "Headphones", price: 2000 }
            ];

            resolve(orders);
        }, 2000);
    });
}

async function displayOrderHistory() {
    try {
        const orders = await fetchOrderHistory();

        console.log("Customer Order History:");

        orders.forEach(order => {
            console.log(
                order.orderId,
                order.product,
                order.price
            );
        });
    } catch (error) {
        console.log("Error:", error.message);
    }
}

displayOrderHistory();
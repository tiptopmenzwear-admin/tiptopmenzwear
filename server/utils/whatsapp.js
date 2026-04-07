// WhatsApp integration utility
// Uses WhatsApp Web URL scheme for sending order confirmation messages

export const generateWhatsAppMessage = (order) => {
  const items = order.items.map(item =>
    `• ${item.product_name} - Color: ${item.color}, Size: ${item.size}, Qty: ${item.quantity} = ₹${(item.unit_price * item.quantity).toLocaleString()}`
  ).join('\n');

  const message = `Hi ${order.customer_name}! 👋

Thank you for your order at *TipTopMenz*! 🎉

📦 *Order Details:*
Order ID: *${order.order_id}*

🛍️ *Items:*
${items}

💰 *Total Amount: ₹${order.total_amount.toLocaleString()}*

📍 *Delivery Address:*
${order.shipping_address}

We'll confirm your order shortly!
📞 Call/WhatsApp: *9629199741*

Thank you for shopping with *TipTopMenz!* 👔✨`;

  return message;
};

export const sendWhatsAppMessage = (order) => {
  const message = generateWhatsAppMessage(order);
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/919629199741?text=${encodedMessage}`;
  return { url: whatsappUrl, message };
};

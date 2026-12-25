import { formatPrice } from './format';

const DEFAULT_WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210';
const DEFAULT_STORE = import.meta.env.VITE_STORE_NAME || 'Kavya Fancy Store';

function cleanNumber(num) {
  return String(num || DEFAULT_WHATSAPP).replace(/[^\d]/g, '');
}

export function buildCartWhatsAppUrl({
  items = [],
  total = 0,
  customerName = '',
  customerPhone = '',
  customerAddress = '',
  note = '',
  whatsappNumber = DEFAULT_WHATSAPP,
  storeName = DEFAULT_STORE,
}) {
  const lines = [
    `Hello ${storeName}!`,
    `I would like to place an order:`,
    '',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. *${item.name}*\n   Qty: ${item.quantity} × ${formatPrice(item.price)} = ${formatPrice(
          item.price * item.quantity
        )}`
    ),
    '',
    `*Total Order Amount: ${formatPrice(total)}*`,
  ];

  if (customerName || customerPhone || customerAddress) {
    lines.push('', '--- Customer Details ---');
    if (customerName) lines.push(`Name: ${customerName}`);
    if (customerPhone) lines.push(`Phone: ${customerPhone}`);
    if (customerAddress) lines.push(`Address: ${customerAddress}`);
  }

  if (note) {
    lines.push('', `Note: ${note}`);
  }

  lines.push('', 'Please confirm availability and delivery details. Thank you!');

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanNumber(whatsappNumber)}?text=${text}`;
}

export function buildSingleProductWhatsAppUrl({
  product,
  quantity = 1,
  whatsappNumber = DEFAULT_WHATSAPP,
  storeName = DEFAULT_STORE,
}) {
  return buildCartWhatsAppUrl({
    items: [{ name: product.name, price: product.price, quantity }],
    total: Number(product.price) * quantity,
    whatsappNumber,
    storeName,
  });
}

export function buildGeneralWhatsAppUrl(message = 'Hello! I have a question about your products.', whatsappNumber = DEFAULT_WHATSAPP) {
  return `https://wa.me/${cleanNumber(whatsappNumber)}?text=${encodeURIComponent(message)}`;
}

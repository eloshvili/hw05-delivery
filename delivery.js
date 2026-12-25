// delivery.js - Calculates delivery fee and total amount to pay
// Rules: Free for members or orders of 50+; otherwise 3 + 0.5 per km

// data
const orderTotal = 60;
const distanceKm = 6;
const isMember = false;

// calculation
const freeThreshold = 50;
const baseFee = 3;
const perKmFee = 0.5;
const calculatedFee = baseFee + distanceKm * perKmFee;

// decision
let deliveryFee;
let statusText;

if (isMember || orderTotal >= freeThreshold) {
  deliveryFee = 0;
  statusText = "Free delivery";
} else {
  deliveryFee = calculatedFee;
  statusText = "Paid delivery";
}

const totalToPay = orderTotal + deliveryFee;

// result
console.log(
  `Order: ${orderTotal}, Distance: ${distanceKm} km, Member: ${isMember} -> ${statusText} (${deliveryFee}), Total to pay: ${totalToPay}`
);
const USER_STATUS_ACTIVE = "active";
const MEMBERSHIP_PREMIUM = 1;
const MIN_ELIGIBLE_AGE = 21;
const MAX_ELIGIBLE_AGE = 60;

function calculateFinalAmount(orderData) {
    const finalAmount = orderData.total - orderData.discount;

    if (!isEligibleForDiscount(orderData)) {
        return finalAmount;
    }

    sendDiscountMessage(orderData.email);
    return finalAmount;
}

function isEligibleForDiscount(orderData) {
    const isEligible =
        orderData.status === USER_STATUS_ACTIVE &&
        orderData.membership === MEMBERSHIP_PREMIUM &&
        orderData.age >= MIN_ELIGIBLE_AGE &&
        orderData.age <= MAX_ELIGIBLE_AGE
    return isEligible;
}

function sendDiscountMessage(email) {
    console.log("Discount applied for", email);
}

// Run
console.log("Final Amount:", calculateFinalAmount({
    total: 2000,
    discount: 500,
    status: "active",
    membership: 1,
    age: 30,
    email: "user@mail.com"
}));

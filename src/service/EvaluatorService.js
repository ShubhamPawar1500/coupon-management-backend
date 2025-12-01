export function calculateDiscount(coupon, cart) {
    const rule = coupon.rule;

    switch (coupon.coupon_type.coupon_name) {
        case "cart-wise":
            return cartWise(rule, cart);
        
        case "product-wise":
            return productWise(rule, cart);

        case "bxgy":
            return bxgy(rule, cart);
    
        default:
            return 0;
    }
}

export function apply(coupon, cart) {
    const discount = calculateDiscount(coupon, cart);
    return { ...cart, discount_applied: discount};
}

function cartWise(rule, cart) {
    const total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return total >= rule.threshold ? (total * rule.discount)/100 : 0;
}

function productWise(rule, cart) {
    const item = cart.items.find(i => i.product_id === rule.product_id);
    
    if(!item) return 0;
    const discount = (item.price * item.quantity * rule.discount) / 100;
    
    cart.items = cart.items.map(i => i.product_id === item.product_id ? { ...i, discount } : { ...i, discount: 0});
    return discount;
}

function bxgy(rule, cart) {
    let times = rule.repition_limit || 1;
    let canRepeat = Infinity;

    // Check how many times buy conditions are met
    rule.buy_products.forEach((b) => {
      const item = cart.items.find((i) => i.product_id === b.product_id);
      if (!item) {
        canRepeat = 0;
        return;
      }
      canRepeat += Math.min(canRepeat, Math.floor(item.quantity / b.quantity));
    });

    const repeatCount = Math.min(canRepeat, times);
    if (repeatCount <= 0) return 0;

    // discount = value of get items
    let discount = 0;
    rule.get_products.forEach((g) => {
      const getItem = cart.items.find((i) => i.product_id === g.product_id);
      if (getItem) {
          discount += getItem.price * g.quantity * repeatCount;
          cart.items = cart.items.map(item => item.product_id === getItem.product_id ? { ...item, quantity: item.quantity + 2, discount} : { ...item, discount: 0});
      }
    });

    return discount;
}
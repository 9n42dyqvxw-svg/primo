// Function kapag pinindot ang Add to Cart
function addToCart(productId, quantity) {
    // I-save ang quantity sa Local Storage
    localStorage.setItem('cartQuantity', quantity);
    
    // Lipat sa Checkout page (optional)
    window.location.href = "checkout.html"; 
}
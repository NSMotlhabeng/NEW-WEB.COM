function purchaseService(){
  const service = servicesData[window.currentService];
  document.getElementById("purchaseTitle").textContent = "Order: " + service.title + " (" + service.price + ")";
  document.getElementById("purchaseModal").style.display = "block";
}

function closePurchase(){
  document.getElementById("purchaseModal").style.display = "none";
}

document.getElementById("purchaseForm").addEventListener("submit", function(e){
  e.preventDefault();
  const service = servicesData[window.currentService];
  const name = this.querySelector("input[placeholder='Your Name']").value;
  const email = this.querySelector("input[placeholder='Email']").value;
  const phone = this.querySelector("input[placeholder='Phone Number']").value;
  const notes = this.querySelector("textarea").value;

  // Option 1: Send order via WhatsApp
  const message = `Hello, I would like to order ${service.title} (${service.price}). My name is ${name}, email: ${email}, phone: ${phone}. Notes: ${notes}`;
  window.open(`https://wa.me/2793772416?text=${encodeURIComponent(message)}`, "_blank");

  // Option 2: You could POST this data to a backend for database storage/payment
  alert("Order sent! We will contact you soon.");
  closePurchase();
});

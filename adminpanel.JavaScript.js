function saveService(){
  const name=document.getElementById("adminName").value;
  const desc=document.getElementById("adminDesc").value;
  const price=document.getElementById("adminPrice").value;
  const img=document.getElementById("adminImg").value;

  if(window.currentService){
    fetch("update_service.php", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        keyname: window.currentService,
        title: name,
        description: desc,
        price: price,
        image: img
      })
    })
    .then(res => res.text())
    .then(msg => alert(msg))
    .catch(err => alert("Error updating service"));
  } else {
    alert("Open a service first!");
  }
}

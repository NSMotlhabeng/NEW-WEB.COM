function toggleAdminPanel(){
  const panel = document.getElementById("adminPanel");
  if(panel.style.display === "block"){
    panel.style.display = "none";
  } else {
    panel.style.display = "block";
  }
}

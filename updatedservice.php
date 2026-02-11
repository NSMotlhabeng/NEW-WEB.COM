<?php
$data = json_decode(file_get_contents("php://input"), true);
$conn = new mysqli("localhost", "root", "", "motlhabeng");

$stmt = $conn->prepare("UPDATE services SET title=?, description=?, price=?, image=? WHERE keyname=?");
$stmt->bind_param("sssss", $data['title'], $data['description'], $data['price'], $data['image'], $data['keyname']);

if($stmt->execute()){
  echo "Service updated successfully!";
} else {
  echo "Update failed.";
}

$stmt->close();
$conn->close();
?>

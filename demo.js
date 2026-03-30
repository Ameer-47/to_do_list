function add() {
  var text = document.getElementById("task").value;

  if (text == "") {
  return;
}

  var item = document.createElement("li");
  item.innerText = text;

   item.onclick = function() {
    item.style.textDecoration = "line-through";
  };

  document.getElementById("list").appendChild(item);
  document.getElementById("task").value = "";
}
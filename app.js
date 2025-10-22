let input = document.querySelector("#todoInput");
let btn = document.querySelector("#btn");
let list = document.querySelector(".list");
let listWrapper = document.querySelector(".list-wrapper");

btn.addEventListener("click", function () {
  if (input.value) {
    let li = document.createElement("li");
    let delet = document.createElement("button");
    li.innerHTML = input.value;
    delet.innerHTML = "Delet";
    list.append(li);
    input.value = "";
    li.appendChild(delet);
    listWrapper.style.display = "block";
    input.focus();
    input.style.border = "1px solid gray";
    delet.addEventListener("click", () => {
      li.remove();
    });
  } else {
    input.style.border = "1px solid red";
  }
});

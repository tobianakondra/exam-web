
function togglemenu () {
  let menulist = document.querySelector(".nav")
  if (menulist.style.maxHeight === "0px") {
    menulist.style.maxHeight = "500px"
  }
  else {
    menulist.style.maxHeight = "0px"
  }
}

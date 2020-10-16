function hideModal(){
    var x = document.getElementById("modal");
    if (x.style.display === "none") {
      x.style.display = "block";
    } else {
      x.style.display = "none";
    }



    console.log("modal hidden");
};
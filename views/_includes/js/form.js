var form = document.getElementById("requestDemo");
form.addEventListener("submit", sendMail, true);

function sendMail(event) {
  event.preventDefault();

  const mail = document.querySelector("#mail").value;
  const name = document.querySelector("#name").value;
  const orga = document.querySelector("#orga").value;
  var data = {
    name: name,
    org: orga,
    mail: mail,
  };
  let datasent = JSON.stringify(data);
  console.log(datasent);
  console.log(data);
  axios
    .post(
      `https://openpublishingfest2.cloud68.co/kotahi-demo-requests`,
      data,
      {}
    )
    .then(function (response) {
      console.log(response);
      document.querySelector("#modal").innerHTML =
        '<p class="thanks">Thanks for your interest, we’ll contact you soon!</p>';
    })
    .catch((error) => {
      document.querySelector("#modal").innerHTML = `
                <p class="thanks">An error occured: ${error}</p>
                <p class="thanks">There has been an error while uploading your form, please contact <a href="mailto:adam@coko.foundation">adam @ coko . foundation</a>.</p>`;
      scrollTo(document.querySelector("#modal"));
    });
}

var form = document.getElementById("requestDemo");
form.addEventListener("submit", sendMail, true);

function sendMail(event) {
  event.preventDefault();

  const mail = document.querySelector("#mail").value;
  const name = document.querySelector("#name").value;
  const orga = document.querySelector("#orga").value;

  if (document.querySelector("#gotcha").value == "") {
    var data = {
      name: name,
      org: orga,
      mail: mail,
    };

    smtp(name, orga, mail);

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
}

function smtp(name, org, mail) {
  Email.send({
    SecureToken: "09d58181-ca21-4caf-9e20-0a4adc81d7b2",
    To: "adam@coko.foundation",
    From: `${mail}`,
    Subject: "a new request for a kotahi demo",
    Body: `Hey Adam,  ${name} from ${org} just asked for a kotahi demo. Here their ${mail}, but you can contact them by answering this mail.`,
  }).then();
}

// to check for badly formatted mail

function emailIsValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function checkMail(mail) {
  if (!emailIsValid(mail)) {
    alert(
      "There is a problem with your email adress. It should look like this: awesome@domain.my"
    );
  }
}

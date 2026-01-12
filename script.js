resultcont.innerHTML = "Your results will show here";


console.log("this is my script")

let result = {
  "tag": "",
  "free": true,
  "role": false,
  "user": "rupamahto825322",
  "email": "rupamahto825322@gmail.com",
  "score": 0.64,
  "state": "deliverable",
  "domain": "gmail.com",
  "reason": "valid_mailbox",
  "mx_found": true,
  "catch_all": null,
  "disposable": false,
  "smtp_check": true,
  "did_you_mean": "",
  "format_valid": true
}

submitBtn.addEventListener("click", async (e) => {
  e.preventDefault()
  console.log("clicked!")
 resultcont.innerHTML = `
  <div>Your result is loading...</div>
  <img src="imgs/loading.svg" alt="loading">
`

  let key = "ema_live_XDADxTkK5suDCKTwfVCNmsZVJOOZDNIp5i5HOa4b"
  let email = document.getElementById("username").value

  let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`
  let res = await fetch(url)
  let result = await res.json()

  let str = ``

  for (let key of Object.keys(result)) {
    if(result[key] !== "" && result[key]!== " "){
         str = str + `<div>${key}: ${result[key]}</div>`
    }
 
  }

  console.log(str)
  resultcont.innerHTML = str;
})







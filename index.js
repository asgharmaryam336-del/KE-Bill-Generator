function generateBill(){

  let name = document.getElementById("name").value;
  let units = parseFloat(document.getElementById("units").value);

  if(name === "" || isNaN(units)){
    alert("Please fill all fields correctly!");
    return;
  }

  let rate;

  if(units <= 100){
    rate = 15;
  }
  else if(units <= 300){
    rate = 22;
  }
  else{
    rate = 30;
  }

  let bill = units * rate;
  let tax = bill * 0.10;
  let total = bill + tax;

  document.getElementById("customerName").innerText = name;
  document.getElementById("customerUnits").innerText = units;
  document.getElementById("rate").innerText = rate;
  document.getElementById("tax").innerText = tax.toFixed(2);
  document.getElementById("totalBill").innerText = total.toFixed(2);

  document.getElementById("billBox").style.display = "block";
}
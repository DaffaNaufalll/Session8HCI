function runAssignment() {
  let output = "";


  let countriesInput = document.getElementById("countries").value;
  let countries = countriesInput.split(",").map(c => c.trim()).filter(c => c);
  let addCountry1 = document.getElementById("addCountry1").value.trim();
  let addCountry2 = document.getElementById("addCountry2").value.trim();
  if (addCountry1) countries.push(addCountry1);
  if (addCountry2) countries.push(addCountry2);


  output += "Full array: " + JSON.stringify(countries) + "\n";


  let removedCountry = countries.pop();
  output += "Removed country : " + (removedCountry ? removedCountry : "None") + "\n";

 
  countries.sort();
  output += "Sorted countries: " + JSON.stringify(countries) + "\n";


  let firstThree = countries.slice(0, 3);
  output += "First 3 countries: " + JSON.stringify(firstThree) + "\n\n";

 
  let student = {
  name: document.getElementById("studentName").value,
  age: parseInt(document.getElementById("studentAge").value) || 0,
  major: document.getElementById("studentMajor").value
};
student.university = document.getElementById("studentUniversity").value;
student.major = student.major; 
output += "Student: " + student.name + ", " + student.age + ", " + student.major + ", " + student.university + "\n\n";
  
let car = new Object();
  car.brand = document.getElementById("carBrand").value;
  car.model = document.getElementById("carModel").value;
  car.year = parseInt(document.getElementById("carYear").value) || 0;
  output += "Car: " + JSON.stringify(car) + "\n\n";


  let price = parseFloat(document.getElementById("price").value) || 0;
  let quantity = parseInt(document.getElementById("quantity").value) || 0;

  function subtotal(price, quantity) {
    return price * quantity;
  }
  const calculateTax = function(amount) {
    return amount * 0.05;
  };
  const calculateTotal = function(price, quantity) {
    let sub = subtotal(price, quantity);
    let tax = calculateTax(sub);
    let total = sub + tax;
    function applyDiscount(total) {
      if (total > 100) {
        return total * 0.9;
      }
      return total;
    }
    return applyDiscount(total);
  };
  output += `Total (with discount if >100) for price=${price} and quantity=${quantity}: ` + calculateTotal(price, quantity) + "\n\n";


  let message = "Global message";
  function showScope() {
    let message = "Local message";
    output += "Inside function: " + message + "\n";
  }
  output += "Outside function: " + message + "\n";
  showScope();

  document.getElementById("output").textContent = output;
}
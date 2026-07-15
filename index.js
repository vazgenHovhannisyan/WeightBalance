function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;

  if (!weight || !height) {
    alert("Введите вес и рост!");
    return;
  }

  const bmi = (weight / (height * height)).toFixed(2);
  let category = "";

  if (bmi < 18.5) category = "Недостаток веса";
  else if (bmi < 25) category = "Норма";
  else if (bmi < 30) category = "Избыточный вес";
  else category = "Ожирение";

  document.getElementById("result").innerText = `Ваш ИМТ: ${bmi} (${category})`;
}

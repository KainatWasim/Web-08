      
       function calculateBMI() {
      const weight = parseFloat(document.getElementById('weight').value);
      const height = parseFloat(document.getElementById('height').value);

      if (!weight || !height || height <= 0) {
        document.getElementById('result').innerText = "Please enter valid values.";
        return;
      }

      const bmi = weight / (height * height);
      const roundedBMI = bmi.toFixed(2);

      let category = "";
      if (bmi < 18.5) {
        category = "Underweight";
      } else if (bmi>18.5 && bmi<25.9) {
        category = "Normal weight";
      } else if (bmi >26 && bmi<40) {
        category = "Overweight";
      } else {
        category = "Obese";
      }

      document.getElementById('result').innerText = `Your BMI is ${roundedBMI} (${category})`;
    }
      
  
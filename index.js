const btn = document.getElementById("calcBtn");

btn.addEventListener("click", function () {
  const birthValue = document.getElementById("birth").value;
  const resultCard = document.getElementById("resultCard");
  const ageText = document.getElementById("ageText");

  if (!birthValue) {
    Swal.fire({
            icon: 'info',
            title: 'Wait...',
            text: 'Please select your birth date first!',
            confirmButtonColor: 'turquoise'
        });
    return;
  }

  const birthDate = new Date(birthValue);
  const today = new Date();

  // تصحيح: تصفير الساعات عشان نقارن الأيام فقط
  const tempToday = new Date();
  tempToday.setHours(0, 0, 0, 0);
  birthDate.setHours(0, 0, 0, 0);

  // الشرط: لو تاريخ الميلاد أكبر من أو يساوي بكرة
  if (birthDate > tempToday) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Birth date cannot be in the future!",
      confirmButtonColor: "turquoise",
    });
    resultCard.style.display = "none";
    return;
  }

  // حساب الفرق
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += lastMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  // تحديث النص وإظهار الكارت
  ageText.innerHTML = `Your Age Is <br>
        <span>${years}</span> years and 
        <span>${months}</span> months and 
        <span>${days}</span> days`;

  resultCard.style.display = "block";
});

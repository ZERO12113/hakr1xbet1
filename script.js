window.onload = function() {
  setTimeout(function() {
    document.getElementById("loader").style.display = "none";
    document.getElementById("loginContainer").style.display = "block";
  }, 2000);
};

document.getElementById("loginButton").addEventListener("click", function() {
  var userId = document.getElementById("userId").value;
  var userKey = document.getElementById("userKey").value;
  var clickSound = document.getElementById("clickSound");

  if (userId.length !== 11 || isNaN(userId)) {
      alert("⚠️ الرجاء كتابة ID صحيح مكون من 11 رقم!");
      return;
  }

  if (userKey === "ZERO") {
      clickSound.play();
      document.getElementById("loginButton").innerText = "جاري التحميل...";
      setTimeout(function() {
          window.location.href = "https://black-birgit-48.tiiny.site";
      }, 1500);
  } else {
      alert("❌ كلمة المرور خطأ!");
  }
});

document.getElementById("telegramButton").addEventListener("click", function() {
  window.open("https://t.me/yourchannel", "_blank");
});

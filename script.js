
// عرض رسالة ترحيب عند الضغط على الزر

const welcomeBtn = document.getElementById("welcomeBtn");

const welcomeMessage = document.getElementById("welcomeMessage");

welcomeBtn.addEventListener("click", function () {

    welcomeMessage.textContent =
        "أهلاً بك في صفحتي الشخصية! أتمنى لك زيارة ممتعة.";

});


// تغيير لون خلفية الصفحة

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("alt-theme");

});

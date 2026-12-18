function showError(fieldName, message) {
    document.getElementById("error-" + fieldName).innerText = message;
    document.getElementById("field-" + fieldName).classList.add("invalid");
}

function clearError(fieldName) {
    document.getElementById("error-" + fieldName).innerText = "";
    document.getElementById("field-" + fieldName).classList.remove("invalid");
}

function validateForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value;
    var message = document.getElementById("message").value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var valid = true;
    var firstInvalid = null;

    clearError("name");
    clearError("email");
    clearError("subject");
    clearError("message");

    if (name === "") {
        showError("name", "กรุณากรอกชื่อ-นามสกุล");
        valid = false;
        firstInvalid = firstInvalid || "name";
    } else if (name.length < 3) {
        showError("name", "ชื่อต้องมีอย่างน้อย 3 ตัวอักษร");
        valid = false;
        firstInvalid = firstInvalid || "name";
    }

    if (email === "") {
        showError("email", "กรุณากรอกอีเมล");
        valid = false;
        firstInvalid = firstInvalid || "email";
    } else if (!emailPattern.test(email)) {
        showError("email", "รูปแบบอีเมลไม่ถูกต้อง เช่น name@example.com");
        valid = false;
        firstInvalid = firstInvalid || "email";
    }

    if (subject === "") {
        showError("subject", "กรุณาเลือกหัวข้อ");
        valid = false;
        firstInvalid = firstInvalid || "subject";
    }

    if (message === "") {
        showError("message", "กรุณากรอกข้อความ");
        valid = false;
        firstInvalid = firstInvalid || "message";
    } else if (message.length < 10) {
        showError("message", "ข้อความต้องมีอย่างน้อย 10 ตัวอักษร");
        valid = false;
        firstInvalid = firstInvalid || "message";
    }

    if (firstInvalid) {
        document.getElementById(firstInvalid).focus();
    }
    return valid;
}

document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (validateForm()) {
            alert("ส่งข้อความเสร็จสิ้น");
            form.reset();
        }
    });

    var names = ["name", "email", "subject", "message"];
    names.forEach(function (n) {
        var el = document.getElementById(n);
        el.addEventListener("input", function () { clearError(n); });
    });
});

$(document).ready(function () {

    $("#theme-button").click(function () {

        var mode = $("html").attr("data-bs-theme");

        if (mode == "light") {
            $("html").attr("data-bs-theme", "dark");
            $("#theme-icon").attr("class", "fa-solid fa-sun");
            $("#theme-text").text("نهاري");
        } else {
            $("html").attr("data-bs-theme", "light");
            $("#theme-icon").attr("class", "fa-solid fa-moon");
            $("#theme-text").text("ليلي");
        }
    });

    $(".filter-button").click(function () {

        $(".filter-button").removeClass("active");

        $(this).addClass("active");

        var type = $(this).attr("data-type");

        if (type == "all") {
            $(".project-card").show();
        } else {
            $(".project-card").hide();

            $("." + type).show();
        }
    });
    function isEmailGood(email) {
        if (email.includes("@") && email.includes(".")) {
            return true;
        } else {
            return false;
        }
    }
    $("#name").on("input", function () {
        if ($(this).val().length < 3) {
            $(this).removeClass("is-valid");
            $(this).addClass("is-invalid");
            $("#name-error").text("الاسم قصير، اكتب 3 أحرف على الأقل");
        } else {
            $(this).removeClass("is-invalid");
            $(this).addClass("is-valid");
            $("#name-error").text("");
        }
    });

    $("#email").on("input", function () {
        if (isEmailGood($(this).val())) {
            $(this).removeClass("is-invalid");
            $(this).addClass("is-valid");
            $("#email-error").text("");
        } else {
            $(this).removeClass("is-valid");
            $(this).addClass("is-invalid");
            $("#email-error").text("بريد غير صحيح، مثال: name@gmail.com");
        }
    });

    $("#message").on("input", function () {
        if ($(this).val().length < 10) {
            $(this).removeClass("is-valid");
            $(this).addClass("is-invalid");
            $("#message-error").text("الرسالة قصيرة، اكتب 10 أحرف على الأقل");
        } else {
            $(this).removeClass("is-invalid");
            $(this).addClass("is-valid");
            $("#message-error").text("");
        }
    });

    $("#contact-form").submit(function (event) {

        event.preventDefault();

        var name = $("#name").val();
        var email = $("#email").val();
        var message = $("#message").val();

        if (name.length < 3) {
            $("#name").addClass("is-invalid");
            $("#name-error").text("الاسم قصير، اكتب 3 أحرف على الأقل");
        }
        if (isEmailGood(email) == false) {
            $("#email").addClass("is-invalid");
            $("#email-error").text("بريد غير صحيح، مثال: name@gmail.com");
        }
        if (message.length < 10) {
            $("#message").addClass("is-invalid");
            $("#message-error").text("الرسالة قصيرة، اكتب 10 أحرف على الأقل");
        }

        if (name.length >= 3 && isEmailGood(email) && message.length >= 10) {

            $("#success-message").removeClass("d-none");

            $("#contact-form")[0].reset();

            $("#name, #email, #message").removeClass("is-valid is-invalid");
        }
    });
    var year = new Date().getFullYear();
    $("#year").text(year);

});

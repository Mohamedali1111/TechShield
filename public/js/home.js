(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Fixed Navbar without shifting

    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.fixed-top').addClass('bg-dark shadow');
        } else {
            $('.fixed-top').removeClass('bg-dark shadow');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Causes progress
    $('.causes-progress').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: false,
        smartSpeed: 1000,
        center: true,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            }
        }
    });

    
})(jQuery);

//subscribe to news letter function 
function subscribe(){
    const email = document.getElementById("news_mail").value;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    
    if(email){
        if(emailRegex.test(email)){
        fetch(`/home/subscribe?mail=${email}`);
        document.getElementById("news_mail").value="";
        alert("You have subscribed to TechShield News Letter ")
        }else{
            alert('Enter Valid Email ');
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // Handle Form Submission
    document.getElementById("feedbackForm").addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const role = document.getElementById("role").value;
        const feedbackText = document.getElementById("feedbackText").value;

        fetch("/home/submit-feedback", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, role, feedbackText })
        })
        .then(async (res)=>{
            if(res.redirected){
                window.location.href=res.url;
                throw new Error('Redirecting — stop further execution');
            }else{
                return  res.json();
            }
           
        }
            
            )
        .then(data => {
            // Hide Form & Show Success Message
            document.getElementById("feedbackForm").style.display = "none";
            document.getElementById("successMessage").style.display = "block";

            setTimeout(() => {
                // Clear Form Fields After 2 Seconds & Reset Modal
                document.getElementById("feedbackForm").reset();
                document.getElementById("feedbackForm").style.display = "block";
                document.getElementById("successMessage").style.display = "none";

                // Close Modal After Animation
                var feedbackModal = bootstrap.Modal.getInstance(document.getElementById('feedbackModal'));
                feedbackModal.hide();
            }, 2500);
        })
        .catch(err => console.error("Error submitting feedback:", err));
    });
});
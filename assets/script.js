$(document).ready(function () {

    // shrink header + shadow after scrolling
    function checkHeader() {
        $('.site-header').toggleClass('is-scrolled', $(window).scrollTop() > 40);
    }
    checkHeader();
    $(window).on('scroll', checkHeader);

    // close mobile menu after tapping a normal link (not the Services toggle)
    $('#mainMenu .nav-link:not(.dropdown-toggle), #mainMenu .dropdown-item').on('click', function () {
        if ($(window).width() < 992) {
            $('#mainMenu').collapse('hide');
        }
    });

});
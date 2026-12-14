
/* =========================================
   YFC SENATE
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const currentPage = window.location.pathname;

    const navigationLinks = document.querySelectorAll(
        ".main-navigation a"
    );

    navigationLinks.forEach(function (link) {

        const linkUrl = new URL(link.href);

        if (
            linkUrl.pathname === currentPage &&
            !linkUrl.hash
        ) {
            link.classList.add("active");
        }

    });

});

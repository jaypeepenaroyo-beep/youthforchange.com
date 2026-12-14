
/* =========================================
   YFC SENATE
   ADMIN DASHBOARD CONTROLLER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("adminSidebar");
    const toggle = document.getElementById("sidebarToggle");

    if (!sidebar || !toggle) {
        return;
    }

    toggle.addEventListener("click", function () {

        const isOpen = sidebar.classList.toggle("open");

        toggle.setAttribute("aria-expanded", isOpen);

        toggle.textContent = isOpen ? "✕" : "☰";

    });

});

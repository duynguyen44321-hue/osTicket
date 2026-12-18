
(function () {
    "use strict";

    // Tên lưu trạng thái giao diện
    const KEY = "osticket_theme";

    // Lấy giao diện đã lưu
    function getTheme() {
        try {
            return localStorage.getItem(KEY) || "light";
        } catch (e) {
            return "light";
        }
    }

    // Áp dụng giao diện
    function applyTheme(theme) {
        if (!document.body) return;

        // Bật hoặc tắt dark mode
        document.body.classList.toggle(
            "dark-mode",
            theme === "dark"
        );

        // Cập nhật nội dung nút
        document.querySelectorAll(".theme-toggle").forEach(function (btn) {
            btn.textContent = theme === "dark"
                ? "☀️ Giao diện sáng"
                : "🌙 Giao diện tối";
        });
    }

    // Khởi tạo giao diện
    function initialize() {
        applyTheme(getTheme());
    }

    // Bắt sự kiện nhấn nút chuyển đổi
    document.addEventListener("click", function (event) {

        const button = event.target.closest(".theme-toggle");

        if (!button) return;

        event.preventDefault();

        // Đổi trạng thái
        const newTheme = getTheme() === "dark"
            ? "light"
            : "dark";

        // Lưu trạng thái
        try {
            localStorage.setItem(KEY, newTheme);
        } catch (e) {
            console.warn("Không thể lưu giao diện:", e);
        }

        // Áp dụng giao diện mới
        applyTheme(newTheme);
    });

    // Chạy khi trang tải xong
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

})();

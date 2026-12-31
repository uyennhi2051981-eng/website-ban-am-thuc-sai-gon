
const filterButtons = document.querySelectorAll("#filterButtons button");
const productItems = document.querySelectorAll(".product-item");
const searchInput = document.getElementById("searchInput");

let currentFilter = "all";
let cartCount = 0;

function filterProducts() {
    const keyword = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    productItems.forEach(item => {
        const matchesFilter =
            currentFilter === "all" ||
            item.classList.contains(currentFilter);

        const matchesSearch = item.dataset.name.includes(keyword);
        const show = matchesFilter && matchesSearch;

        item.classList.toggle("hidden-product", !show);

        if (show) visibleCount++;
    });

    document.getElementById("noResult").hidden = visibleCount !== 0;
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        currentFilter = button.dataset.filter;

        filterProducts();
    });
});

searchInput.addEventListener("input", filterProducts);

document.getElementById("searchForm").addEventListener("submit", event => {
    event.preventDefault();

    filterProducts();

    document.getElementById("monan").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;

        alert(
            "Đã thêm " + button.dataset.name +
            " vào giỏ hàng!\nSố món đã chọn: " + cartCount
        );
    });
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("newsletterMessage").textContent =
        "Cảm ơn bạn đã đăng ký nhận tin!";

    event.target.reset();
});

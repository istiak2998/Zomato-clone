// ইনপুট ফিল্ডে 'Enter' চাপলে সার্চ সার্চ করার বেসিক ইন্টারঅ্যাকশন
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector("main input");

    searchInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            const query = searchInput.value.trim();
            if (query !== "") {
                alert(`Searching for: ${query}`);
            } else {
                alert("Please enter a restaurant or food name.");
            }
        }
    });
});
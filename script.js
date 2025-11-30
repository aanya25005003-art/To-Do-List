
document.getElementById("resetBtn").onclick = function () {
    localStorage.clear();
    location.reload();
};

document.getElementById("printBtn").onclick = function () {
    window.print();
};


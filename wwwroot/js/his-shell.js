window.hisShell = {
    focusSearch() {
        document.querySelector(".topbar-search input")?.focus();
    },
    showDialog(dialog) {
        if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
    },
    closeDialog(dialog) {
        if (dialog instanceof HTMLDialogElement && dialog.open) dialog.close();
    }
};

document.addEventListener("click", event => {
    const button = event.target.closest(".doctor-station-scroll-button");
    if (!button) return;
    const shell = button.closest(".doctor-station-tabs-shell");
    const tabs = shell?.querySelector(".doctor-station-tabs");
    if (!tabs) return;
    const direction = Number(button.dataset.scrollDirection || 1);
    tabs.scrollBy({ left: direction * Math.max(220, tabs.clientWidth * 0.7), behavior: "smooth" });
});

document.addEventListener("wheel", event => {
    const tabs = event.target.closest(".doctor-station-tabs");
    if (!tabs || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    if (tabs.scrollWidth <= tabs.clientWidth) return;
    event.preventDefault();
    tabs.scrollLeft += event.deltaY;
}, { passive: false });

window.hisShell = {
    fullscreenRef: null,
    fullscreenHandler: null,
    toolsRef: null,
    toolsPointerHandler: null,
    toolsKeyHandler: null,
    async toggleFullscreen() {
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else {
                await document.documentElement.requestFullscreen();
            }
        } catch (error) {
            console.error("ไม่สามารถเปลี่ยนโหมดเต็มหน้าจอได้", error);
        }
        return Boolean(document.fullscreenElement);
    },
    setZoom(level) {
        document.body.style.zoom = level + "%";
    },
    focusSearch() {
        document.querySelector(".topbar-search input")?.focus();
    },
    registerFullscreen(dotnetRef) {
        window.hisShell.unregisterFullscreen();
        window.hisShell.fullscreenRef = dotnetRef;
        window.hisShell.fullscreenHandler = () => {
            window.hisShell.fullscreenRef?.invokeMethodAsync("OnFullscreenChanged", Boolean(document.fullscreenElement));
        };
        document.addEventListener("fullscreenchange", window.hisShell.fullscreenHandler);
        dotnetRef.invokeMethodAsync("OnFullscreenChanged", Boolean(document.fullscreenElement));
    },
    unregisterFullscreen() {
        if (window.hisShell.fullscreenHandler) {
            document.removeEventListener("fullscreenchange", window.hisShell.fullscreenHandler);
        }
        window.hisShell.fullscreenHandler = null;
        window.hisShell.fullscreenRef = null;
    },
    registerTools(dotnetRef) {
        window.hisShell.unregisterTools();
        window.hisShell.toolsRef = dotnetRef;
        window.hisShell.toolsPointerHandler = (event) => {
            const root = document.querySelector(".topbar-tools");
            if (root && !root.contains(event.target)) {
                window.hisShell.toolsRef?.invokeMethodAsync("OnToolsOutside");
            }
        };
        window.hisShell.toolsKeyHandler = (event) => {
            if (event.key === "Escape") {
                window.hisShell.toolsRef?.invokeMethodAsync("OnToolsEscape");
            }
        };
        document.addEventListener("pointerdown", window.hisShell.toolsPointerHandler);
        document.addEventListener("keydown", window.hisShell.toolsKeyHandler);
    },
    unregisterTools() {
        if (window.hisShell.toolsPointerHandler) {
            document.removeEventListener("pointerdown", window.hisShell.toolsPointerHandler);
        }
        if (window.hisShell.toolsKeyHandler) {
            document.removeEventListener("keydown", window.hisShell.toolsKeyHandler);
        }
        window.hisShell.toolsPointerHandler = null;
        window.hisShell.toolsKeyHandler = null;
        window.hisShell.toolsRef = null;
    }
};

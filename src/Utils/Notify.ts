type NotifyFn = (message: string) => void;

const log = (level: "info" | "success" | "error", message: string) => {
    // Minimal notifier placeholder until a real UI is wired.
    const prefix = level.toUpperCase();
    if (typeof window !== "undefined" && window.alert && level === "error") {
        window.alert(`${prefix}: ${message}`);
    }
    console[level === "error" ? "error" : "log"](`${prefix}: ${message}`);
};

export const notify: { info: NotifyFn; success: NotifyFn; error: NotifyFn } = {
    info: (message) => log("info", message),
    success: (message) => log("success", message),
    error: (message) => log("error", message),
};


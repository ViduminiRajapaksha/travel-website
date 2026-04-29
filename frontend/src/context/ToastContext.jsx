import { useState } from "react";
import { ToastContext } from "./toastContext";

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const removeToast = (id) => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
    };

    const showToast = ({ title, message, type = "info" }) => {
        const id = crypto.randomUUID();
        const toast = { id, title, message, type };

        setToasts((current) => [...current, toast]);
        window.setTimeout(() => removeToast(id), 3800);
    };

    return (
        <ToastContext.Provider value={{ showToast, removeToast }}>
            {children}
            <div className="toast-stack" aria-live="polite" aria-atomic="true">
                {toasts.map((toast) => (
                    <div key={toast.id} className={`toast toast-${toast.type}`}>
                        <div>
                            <strong>{toast.title}</strong>
                            <p>{toast.message}</p>
                        </div>
                        <button type="button" className="toast-close" onClick={() => removeToast(toast.id)}>
                            x
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};

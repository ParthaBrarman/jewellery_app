import { useContext } from "react";
import { useState } from "react";
import { createContext } from "react"
import { Children } from "react";


const ToasterContent = createContext();

export const ToasterProvider = ({ Children }) => {
    const [message, setMessage] = useState(null);

    const showToast = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(null), 3000);
    };

    return (
        <ToasterContent.Provider value={{ showToast }}>
            {Children}
            {message && (
                <div className="mn_toaster fixed top-0 right-0 p-4 flex flex-col gap-2">
                    <div className="toaster_wrp">{message}</div>
                </div>
            )}
        </ToasterContent.Provider>
    );
};

export const useToaster = () => useContext(ToasterContent);
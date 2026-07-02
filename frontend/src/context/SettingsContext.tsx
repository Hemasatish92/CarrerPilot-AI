import {
    createContext,
    useContext,
    useState,
} from "react";

const SettingsContext = createContext<any>(null);

export function SettingsProvider({
    children,
}: any) {

    const [model, setModel] = useState("gemini");

    return (
        <SettingsContext.Provider
            value={{
                model,
                setModel,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    return useContext(SettingsContext);
}
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

type Analysis = any;

type ResumeContextType = {
    resumeId: string;
    setResumeId: (id: string) => void;

    analysis: Analysis;
    setAnalysis: (analysis: Analysis) => void;
};

const ResumeContext = createContext<
    ResumeContextType | undefined
>(undefined);

export function ResumeProvider({
    children,
}: {
    children: ReactNode;
}) {

    const [resumeId, setResumeId] = useState("");

    const [analysis, setAnalysis] = useState({});

    return (

        <ResumeContext.Provider
            value={{
                resumeId,
                setResumeId,
                analysis,
                setAnalysis,
            }}
        >
            {children}
        </ResumeContext.Provider>

    );

}

export function useResume() {

    const context = useContext(ResumeContext);

    if (!context)
        throw new Error(
            "useResume must be used inside ResumeProvider"
        );

    return context;

}
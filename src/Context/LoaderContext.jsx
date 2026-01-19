import React, { createContext, useContext, useState, useEffect } from 'react';
import Loader from '../First Page/Loader';

const LoaderContext = createContext();

export const useLoader = () => useContext(LoaderContext);

export const LoaderProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(false);

    // Function to trigger loader and navigate or just show loader
    const triggerLoading = (callback) => {
        setIsLoading(true);
        // Custom delay time, can be parameterized
        setTimeout(() => {
            if (callback) callback();
            setIsLoading(false);
        }, 4000); // 4 seconds delay as per user request in MyProject
    };

    return (
        <LoaderContext.Provider value={{ isLoading, triggerLoading }}>
            {isLoading && <Loader />}
            {children}
        </LoaderContext.Provider>
    );
};

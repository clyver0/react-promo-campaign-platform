import { useState, useEffect } from "react";

export function useABTest(testName, variants = ["control", "variant"]) {
    const storageKey = `ab_test_${testName}`;
    const [variant, setVariant] = useState(null);

    useEffect(()=>{
        const stored = localStorage.getItem(storageKey);

        if (stored && variants.includes(stored)){
            setVariant(stored);
        } else{
            const assigned = variants[Math.floor(Math.random() * variants.length)];
            localStorage.setItem(storageKey, assigned);
            setVariant(assigned);
        }

    }, [testName]);

    return variant;
}
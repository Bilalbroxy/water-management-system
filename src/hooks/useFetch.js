import { useState, useEffect } from 'react';

const useFetch = (apiFunc, instantRun = true) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(instantRun);
    const [error, setError] = useState(null);

    const execute = async (...args) => {
        try {
            setLoading(true);
            const res = await apiFunc(...args);
            setData(res);
            setError(null);
            return res;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (instantRun) {
            execute();
        }
    }, [instantRun]);

    return { data, loading, error, execute };
};

export default useFetch;

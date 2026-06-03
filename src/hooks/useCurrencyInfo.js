import { useEffect, useState } from "react";
function useCurrencyInfo(currency) {
    const [data, setData] = useState({});
    
    useEffect(() => {
        if (!currency) return;
        
        fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`)
            .then((response) => {
                if (!response.ok) throw new Error('API error');
                return response.json();
            })
            .then((response) => {
                console.log("API Response:", response);
                console.log("Currency data for", currency, ":", response[currency]);
                setData(response[currency] || {});
            })
            .catch((error) => {
                console.error("Error fetching currency data:", error);
                setData({});
            });

    }, [currency]);
     
    return { currencyInfo: data };
}

export default useCurrencyInfo;
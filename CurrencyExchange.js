export const exchangeCurrency = async (inputCurr, outputCurr) => {
    try {
        const res = await fetch(`https://api.frankfurter.dev/v1/latest?base=${inputCurr}&symbols=${outputCurr}`);
       
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        
        const rateObj = await res.json();
        const rate = rateObj.rates[outputCurr];
        console.log(rate);
        return rate;
    } catch (err) {
        console.error("error happened:", err);
    }
};

// exchangeCurrency("USD", "MYR");
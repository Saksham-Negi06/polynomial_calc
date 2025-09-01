const testCase = {
    keys: { n: 4, k: 3 },
    "1": { base: "10", value: "5" },      
    "2": { base: "10", value: "3" },      
    "3": { base: "2", value: "1010" }, // This value is 10 in decimal
    "4": { base: "16", value: "f" }    // This value is 15 in decimal
};
const totalEntries = testCase.keys.n;
const polynomialDegree = testCase.keys.k - 1;

const parseValue = async ({ value, base }) => {
    return parseInt(value, base);
};

const extractRoots = async () => {
    const parsedRoots = [];

    for (let index = 1; index <= totalEntries; index++) {
        if (testCase[index]) {
            const root = await parseValue(testCase[index]);
            parsedRoots.push(root);
        }
    }

    return parsedRoots.slice(0, polynomialDegree);
};

const computeCoefficients = (roots) => {
    // Starts with the polynomial '1'
    const coefficients = [1]; 

    for (const root of roots) {
        // This loop multiplies the current polynomial by (x - root)
        coefficients.push(0);
        for (let i = coefficients.length - 1; i >= 1; i--) {
            coefficients[i] -= root * coefficients[i - 1];
        }
    }

    return coefficients;
};

const main = async () => {
    const roots = await extractRoots();
    const coefficients = computeCoefficients(roots);
    console.log("Calculated Coefficients:", coefficients);
};

main();
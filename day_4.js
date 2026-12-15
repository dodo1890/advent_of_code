const convertToIndividualDigits = (number) => {
    const string = (number + "").split("");
    return string.map((e) => Number(e));
};

const areElementsAscending = (digits) => {
    for (let i = 1; i < digits.length; i++) {
        if (digits[i - 1] > digits[i]) {
            return true;
        }
    }
    return false;
};

const groupPairs = (digits) => {
    const groups = [1];
    for (let n = 1; n < digits.length; n++) {
        if (digits[n - 1] === digits[n]) {
            groups[groups.length - 1] = groups.at(-1) + 1;
        } else {
            groups.push(1);
        }
    }
    return groups;
};

const checkForPairs = (digits) => {
    const groups = groupPairs(digits);
    return groups.some((e) => e === 2);
};

const findNumberOfCombos = (start, end) => {
    let count = 0;
    for (let i = start; i <= end; i++) {
        const digits = convertToIndividualDigits(i);
        if (checkForPairs(digits) && !areElementsAscending(digits)) {
            count++;
        }
    }
    return count;
};

console.log(findNumberOfCombos(245182, 790572));

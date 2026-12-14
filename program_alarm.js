const initState =
    "1,0,0,3,1,1,2,3,1,3,4,3,1,5,0,3,2,10,1,19,1,19,9,23,1,23,6,27,1,9,27,31,1,31,10,35,2,13,35,39,1,39,10,43,1,43,9,47,1,47,13,51,1,51,13,55,2,55,6,59,1,59,5,63,2,10,63,67,1,67,9,71,1,71,13,75,1,6,75,79,1,10,79,83,2,9,83,87,1,87,5,91,2,91,9,95,1,6,95,99,1,99,5,103,2,103,10,107,1,107,6,111,2,9,111,115,2,9,115,119,2,13,119,123,1,123,9,127,1,5,127,131,1,131,2,135,1,135,6,0,99,2,0,14,0";

const convertToNumbers = (state) => {
    return state.split(",").map((ele) => Number(ele));
};

const intcode = convertToNumbers(initState);

intcode[1] = 72;
intcode[2] = 64;

const getAddresses = (program, index) => {
    const offset = 1;
    const max = 4;
    return program.slice(index + offset, index + max);
};

const isAddresserValid = (addresses, program) => {
    const length = program.length;
    return addresses.some((ele) => {
        return ele < 0 || Number.isNaN(ele) || ele > length - 1;
    });
};

const excecuteAddition = ({ program, index }) => {
    const increment = 4;
    const newProgram = [...program];
    const addresses = getAddresses(newProgram, index);
    const [address1, address2, result] = addresses;
    if (isAddresserValid(addresses, newProgram)) {
        return {
            program: [...program],
            index: index,
            isTermnated: true,
        };
    }
    newProgram[result] = newProgram[address1] + newProgram[address2];
    return {
        program: newProgram,
        index: index + increment,
        isTermnated: false,
    };
};

const excecuteMultiplication = ({ program, index }) => {
    const increment = 4;
    const newProgram = [...program];
    const addresses = getAddresses(newProgram, index);
    const [address1, address2, result] = addresses;
    if (isAddresserValid(addresses, newProgram)) {
        return {
            program: [...program],
            index: index,
            isTermnated: true,
        };
    }
    newProgram[result] = newProgram[address1] * newProgram[address2];
    return {
        program: newProgram,
        index: index + increment,
        isTermnated: false,
    };
};

const programExecution = (machine) => {
    const add = 1;
    const mul = 2;
    const halt = 99;

    const instruction = machine.program[machine.index];
    switch (instruction) {
        case add:
            return excecuteAddition(machine);
        case mul:
            return excecuteMultiplication(machine);
        case halt:
        default:
            return {
                program: machine.program,
                index: machine.index,
                isTermnated: true,
            };
    }
};

const interpreter = (intcode) => {
    let machine = {
        program: [...intcode],
        index: 0,
        isTermnated: false,
    };

    while (!machine.isTermnated) {
        machine = programExecution(machine);
    }
    return machine.program;
};

console.log(interpreter(intcode));

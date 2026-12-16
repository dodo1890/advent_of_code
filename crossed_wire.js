const path1 = ["R8", "U5", "L5", "D3"];
const path2 = ["U7", "R6", "D4", "L4"];

const move = {
    R: { dx: 1, dy: 0 },
    L: { dx: -1, dy: 0 },
    U: { dx: 0, dy: 1 },
    D: { dx: 0, dy: -1 },
};

const findWire = (endPoint, path) => {
    const previusPoint = endPoint.at(-1).at(-1);
    const dir = path.slice(0, 1);
    const wire = [previusPoint];
    const magnitude = Number(path.slice(1));

    for (let i = 0; i < magnitude; i++) {
        const lastPoint = wire.at(-1);
        wire.push({
            x: lastPoint.x + move[dir].dx,
            y: lastPoint.y + move[dir].dy,
        });
    }
    return wire.slice(1);
};

const findRoute = (paths) => {
    const origitn = { x: 0, y: 0 };
    const wholePath = [[origitn]];
    for (let j = 0; j < paths.length; j++) {
        const path = findWire(wholePath, paths[j]);
        wholePath.push(path);
    }
    return wholePath;
};

const areSameCordinates = (point1, point2) => {
    return point1.x === point2.x && point1.y === point2.y;
};

const findIntersectingPoints = (path1, path2) => {
    const path1Cordinates = findRoute(path1).flat();
    const path2Cordinates = findRoute(path2).flat();
    const intersectors = [];
    for (let p1 = 0; p1 < path1Cordinates; p1++) {
        for (let p2 = 0; p2 < path2Cordinates; p2++) {
            if (areSameCordinates(path1Cordinates[p1], path2Cordinates[p2])) {
                intersectors.push(path1Cordinates[p1]);
            }
        }
    }
    return intersectors;
};

console.log(findRoute(path1).flat());

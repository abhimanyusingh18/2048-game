// Simple testing framework
const tests = [];
function test(name, fn) {
    tests.push({ name, fn });
}

function runTests() {
    const results = document.getElementById('results');
    let passed = 0;
    let failed = 0;

    tests.forEach(t => {
        const li = document.createElement('li');
        try {
            t.fn();
            li.textContent = `✅ ${t.name}`;
            li.style.color = 'green';
            passed++;
        } catch (e) {
            li.textContent = `❌ ${t.name}: ${e.message}`;
            li.style.color = 'red';
            failed++;
            console.error(e);
        }
        results.appendChild(li);
    });

    const summary = document.createElement('div');
    summary.textContent = `Total: ${tests.length}, Passed: ${passed}, Failed: ${failed}`;
    summary.style.fontWeight = 'bold';
    summary.style.marginTop = '20px';
    results.prepend(summary);
}

function assert(condition, message) {
    if (!condition) {
        throw new Error(message || "Assertion failed");
    }
}

function assertEqual(actual, expected, message) {
    if (actual !== expected) {
        throw new Error(`${message || "Assertion failed"}: Expected ${expected}, got ${actual}`);
    }
}

// --- Tests ---

test("Grid initialization", () => {
    const grid = new Grid(4);
    assertEqual(grid.size, 4, "Grid size should be 4");
    assertEqual(grid.cells.length, 4, "Grid should have 4 rows");
    assertEqual(grid.cells[0].length, 4, "Grid should have 4 columns");
});

test("Grid empty cells", () => {
    const grid = new Grid(4);
    const available = grid.availableCells();
    assertEqual(available.length, 16, "New grid should have 16 empty cells");
});

test("Grid insert and remove tile", () => {
    const grid = new Grid(4);
    const tile = new Tile({ x: 0, y: 0 }, 2);

    grid.insertTile(tile);
    assertEqual(grid.cells[0][0], tile, "Tile should be at (0,0)");
    assert(grid.cellOccupied({ x: 0, y: 0 }), "Cell (0,0) should be occupied");

    grid.removeTile(tile);
    assertEqual(grid.cells[0][0], null, "Cell (0,0) should be empty after removal");
});

test("Tile initialization", () => {
    const tile = new Tile({ x: 1, y: 2 }, 4);
    assertEqual(tile.x, 1, "Tile x should be 1");
    assertEqual(tile.y, 2, "Tile y should be 2");
    assertEqual(tile.value, 4, "Tile value should be 4");
});

test("Tile default value", () => {
    const tile = new Tile({ x: 0, y: 0 });
    assertEqual(tile.value, 2, "Default tile value should be 2");
});

// Mock classes for GameManager testing
class MockInputManager {
    on() { }
}
class MockActuator {
    actuate() { }
    continueGame() { }
}
class MockStorageManager {
    getGameState() { return null; }
    clearGameState() { }
    getBestScore() { return 0; }
    setBestScore() { }
    setGameState() { }
}

test("GameManager initialization", () => {
    const gm = new GameManager(4, MockInputManager, MockActuator, MockStorageManager);
    assertEqual(gm.size, 4, "Game size should be 4");
    assertEqual(gm.startTiles, 2, "Should start with 2 tiles");
    // Check if grid is initialized
    assert(gm.grid instanceof Grid, "Grid should be initialized");
    // Check if tiles were added
    assert(gm.grid.availableCells().length < 16, "Should have added start tiles");
});

// Run tests when page loads
window.onload = runTests;

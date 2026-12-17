const { test } = require('node:test');
const assert = require('node:assert');
const controller = require('./controller');

//getPrimes
test('getPrimes returns correct prime numbers - 10', () => {
    assert.deepStrictEqual(controller.getPrimes(10), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
});

test('getPrimes returns correct prime numbers - 7', () => {
    assert.deepStrictEqual(controller.getPrimes(7), [2, 3, 5, 7, 11, 13, 17]);
});

//createTable
test('createTable generates correct multiplication table - 5', () => {
    const expected = [
        ["", 2, 3, 5, 7, 11],
        [2, 4, 6, 10, 14, 22],
        [3, 6, 9, 15, 21, 33],
        [5, 10, 15, 25, 35, 55],
        [7, 14, 21, 35, 49, 77],
        [11, 22, 33, 55, 77, 121]
    ];

    assert.deepStrictEqual(controller.createTable(5), expected);
});

test('createTable generates correct multiplication table - 2', () => {
    const expected = [
        ["", 2, 3],
        [2, 4, 6],
        [3, 6, 9]
    ];

    assert.deepStrictEqual(controller.createTable(2), expected);
});

//renderTable
test('renderTable displays error for invalid input', () => {
    const req = {
        body: { number: '5.5' }
    };

    let result;

    const res = {
        render: (view, data) => {
            result = { view, data };
        }
    };

    controller.renderTable(req, res);

    assert.strictEqual(result.view, 'page');
    assert.strictEqual(
        result.data.error,
        'Please enter a whole number greater than 0.'
    );
});

test('renderTable displays multiplication table for valid input', () => {
    const req = {
        body: { number: '3' }
    };

    let result;

    const res = {
        render: (view, data) => {
            result = { view, data };
        }
    };

    controller.renderTable(req, res);

    assert.strictEqual(result.view, 'page');

    assert.deepStrictEqual(result.data.table, [
        ['', 2, 3, 5],
        [2, 4, 6, 10],
        [3, 6, 9, 15],
        [5, 10, 15, 25]
    ]);
});
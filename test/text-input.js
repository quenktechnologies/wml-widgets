const assert = require('assert');
const { TextInput } = require('../lib/control/text-input');

describe('TextInput keyboard filtering', () => {
    const input = new TextInput({ match: '[0-9]' }, []);

    function isBlocked(key, modifiers = {}) {
        let blocked = false;
        input.values.attrs.onkeydown({
            key,
            ...modifiers,
            target: { value: '123' },
            preventDefault: () => (blocked = true)
        });
        return blocked;
    }

    it('allows shortcuts even when their key does not match', () => {
        assert.strictEqual(isBlocked('a', { ctrlKey: true }), false);
        assert.strictEqual(isBlocked('c', { metaKey: true }), false);
        assert.strictEqual(isBlocked('x', { altKey: true }), false);
    });

    it('still filters typed characters, including shifted characters', () => {
        assert.strictEqual(isBlocked('4'), false);
        assert.strictEqual(isBlocked('a'), true);
        assert.strictEqual(isBlocked('A', { shiftKey: true }), true);
    });

    it('allows editing and navigation keys', () => {
        assert.strictEqual(isBlocked('Backspace'), false);
        assert.strictEqual(isBlocked('ArrowLeft'), false);
    });
});

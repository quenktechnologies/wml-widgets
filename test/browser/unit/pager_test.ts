import { strictEqual } from 'assert';
import { Pager, PAGER_PREVIOUS, PAGER_NEXT } from '../../../lib/control/pager';
import { RangedPager } from '../../../lib/control/ranged-pager';

describe('Pager', () => {
    it('keeps disabled links by default', () => {
        const host = document.createElement('div');
        host.appendChild(new Pager({ total: 1 }, []).render());
        strictEqual(host.querySelectorAll('li').length, 2);
        strictEqual(host.querySelectorAll('a').length, 0);
    });

    it('can hide both links when there is nowhere to go', () => {
        for (const total of [0, 1]) {
            const host = document.createElement('div');
            const attrs = { total, hideDisabled: true };
            host.appendChild(new Pager(attrs, []).render());
            strictEqual(host.querySelectorAll('li').length, 0);
        }
    });

    it('updates which links are hidden when the page changes', () => {
        const host = document.createElement('div');
        const attrs = { total: 3, hideDisabled: true };
        host.appendChild(new Pager(attrs, []).render());
        const previous = () => host.querySelector<HTMLElement>('.' + PAGER_PREVIOUS + ' a');
        const next = () => host.querySelector<HTMLElement>('.' + PAGER_NEXT + ' a');

        strictEqual(host.querySelector('.' + PAGER_PREVIOUS), null);
        next()!.click();
        strictEqual(host.querySelectorAll('a').length, 2);
        next()!.click();
        strictEqual(host.querySelector('.' + PAGER_NEXT), null);
        previous()!.click();
        strictEqual(host.querySelectorAll('a').length, 2);
    });

    it('updates the links when selecting a page number in a ranged pager', () => {
        const host = document.createElement('div');
        const attrs = { total: 3, hideDisabled: true };
        host.appendChild(new RangedPager(attrs, []).render());
        strictEqual(host.querySelector('.' + PAGER_PREVIOUS), null);
        strictEqual(host.querySelectorAll('li').length, 4);
        host.querySelectorAll<HTMLElement>('a')[2].click();
        strictEqual(host.querySelector('.' + PAGER_NEXT), null);
        strictEqual(host.querySelectorAll('li').length, 4);
    });
});

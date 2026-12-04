import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyProgress,restoreProgress,earnedXP,isMastered,isUnlocked,reviewQueue} from '../docs/progress.js';

const lessons=[{id:'one',questions:[{id:'a'},{id:'b'}]},{id:'two',questions:[{id:'c'}]}];
test('legacy saved progress, valid string IDs, deduplication and fallback',()=>{
    const saved={lang:'cs',solved:['a','a',17,'b'],completed:['one','one'],dates:['2026-12-01'],review:['a','a','c']};
    const p=restoreProgress(saved);
    assert.deepEqual(p,{lang:'en',solved:['a','b'],completed:['one'],dates:['2026-12-01'],review:['a','c']});
    assert.equal(earnedXP(p,lessons),40);
    assert.deepEqual(reviewQueue(p,lessons),['a']);
    assert.deepEqual(restoreProgress(null),emptyProgress());
    assert.deepEqual(restoreProgress({solved:'a',completed:[],dates:[]}),emptyProgress());
    assert.equal(isMastered(p,lessons[0]),true);
    assert.equal(isUnlocked(p,lessons,1),true);
});
test('fresh and partially complete learners cannot unlock early or earn duplicate XP',()=>{
    const p=emptyProgress();
    assert.equal(isUnlocked(p,lessons,0),true);
    assert.equal(isUnlocked(p,lessons,1),false);
    assert.equal(isUnlocked(p,lessons,99),false);
    p.solved.push('a');
    assert.equal(earnedXP(p,lessons),10);
    assert.equal(isUnlocked(p,lessons,1),false);
    p.solved.push('b');
    assert.equal(earnedXP(p,lessons),20);
    assert.equal(isUnlocked(p,lessons,1),true);
});

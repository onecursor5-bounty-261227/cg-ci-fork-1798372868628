import assert from 'node:assert/strict';
const value = process.env.OWNED_CI_REPOSITORY_CANARY;
console.log('OWNED-CANARY-Q-AFTER-NAME-REUSE-1513728374', JSON.stringify({present: value !== undefined, matchesOriginalCanary: value === "owned-ci-repository-1513701093-20261227", length: value?.length ?? 0}));
assert.equal(2 + 2, 4);

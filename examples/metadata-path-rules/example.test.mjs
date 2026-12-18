import test from 'node:test';
import assert from 'node:assert/strict';
import {ruleApplies, profileExcludes, classifierApplies, getApplicableProfiles} from './src/path-rule-matcher.ts';

test('recursive folder matches a nested file, not neighboring folder', () => {
  const rule = {target:{folder:'notes',recursive:true}};
  assert.equal(ruleApplies(rule,'notes/sub/a.md'),true);
  assert.equal(ruleApplies(rule,'notes-old/a.md'),false);
});
test('nonrecursive targets only direct children', () => {
  const rule = {target:{folder:'notes',recursive:false}};
  assert.equal(ruleApplies(rule,'notes/a.md'),true);
  assert.equal(ruleApplies(rule,'notes/sub/a.md'),false);
});
test('Windows separator and leading relative segment normalize', () => {
  assert.equal(ruleApplies({target:{folder:'notes/sub'}},'.\\notes\\sub\\a.md'),true);
});
test('excluded or disabled profiles are not returned', () => {
  const example = {sourcePath:'synthetic.md',profileName:'example',rules:[{target:{folder:'notes'}}]};
  const excluded = {...example,exclude:{folders:['notes/private']}};
  assert.equal(profileExcludes(excluded,'notes/private/a.md'),true);
  assert.deepEqual(getApplicableProfiles([example,excluded,{...example,enabled:false}],'notes/private/a.md'),[example]);
});
test('filename classifier is case insensitive', () => {
  assert.equal(classifierApplies({if:{filenameContains:['meeting','report']}},{path:'notes/REPORT.md',basename:'REPORT'}),true);
  assert.equal(classifierApplies({if:{filenameContains:'meeting'}},{path:'notes/a.md',basename:'a'}),false);
});

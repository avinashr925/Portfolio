import test from 'node:test';
import assert from 'node:assert/strict';

import { isValidExternalUrl, isValidEmail } from '../src/config/site.ts';
import { cosineSimilarity, searchProjects, tokenize } from '../src/lib/search.ts';
import { validateContactPayload } from '../src/lib/contact-validation.ts';
import { projectsConfig, featuredProjects, getProjectBySlug } from '../src/config/projects.ts';
import { allSkills } from '../src/data/skills.ts';

test('site.ts URL validation filters valid links and rejects unsafe/placeholder links', () => {
  assert.equal(isValidExternalUrl('https://github.com/avinashr925'), true);
  assert.equal(isValidExternalUrl('https://codeforces.com/profile/avinashcodes_19'), true);
  assert.equal(isValidExternalUrl('https://stay-smart-bice.vercel.app/'), true);

  assert.equal(isValidExternalUrl(''), false);
  assert.equal(isValidExternalUrl('#'), false);
  assert.equal(isValidExternalUrl('/'), false);
  assert.equal(isValidExternalUrl('https://TODO_URL.com'), false);
  assert.equal(isValidExternalUrl('javascript:alert(1)'), false);
});

test('site.ts email validation enforces format and rejects placeholders', () => {
  assert.equal(isValidEmail('avinashgumma1905@gmail.com'), true);
  assert.equal(isValidEmail('user.name+tag@sub.domain.edu'), true);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('plainaddress'), false);
  assert.equal(isValidEmail('YOUR_EMAIL_ADDRESS@domain.com'), false);
});

test('search.ts TF-IDF cosine similarity and project search return accurate matches', () => {
  assert.ok(Math.abs(cosineSimilarity([0.5, 0.5], [0.5, 0.5]) - 1.0) < 0.0001);
  assert.equal(cosineSimilarity([1, 0], [0, 1]), 0);

  const tokens = tokenize('Two-pass C assembler & SIMPLEX emulator');
  assert.ok(tokens.includes('c'));
  assert.ok(tokens.includes('assembler'));

  const copilotRes = searchProjects('TF-IDF Jest Redis');
  assert.ok(copilotRes.results.length > 0);
  assert.equal(copilotRes.results[0].project.slug, 'ai-career-copilot');

  const simplexRes = searchProjects('two-pass assembler emulator 65536');
  assert.ok(simplexRes.results.length > 0);
  assert.equal(simplexRes.results[0].project.slug, 'simplex-assembler-emulator');
});

test('contact-validation.ts validates fields and traps honeypot spam', () => {
  const valid = validateContactPayload({
    name: 'Ada Lovelace',
    email: 'ada@computing.org',
    message: 'Hello Avinash, interested in discussing an internship.',
  });
  assert.equal(valid.valid, true);
  if (valid.valid) assert.equal(valid.isSpam, false);

  const spam = validateContactPayload({
    name: 'Bot',
    email: 'bot@spam.com',
    message: 'Automated spam message content',
    honeypot: 'http://spam.example',
  });
  assert.equal(spam.valid, true);
  if (spam.valid) assert.equal(spam.isSpam, true);

  const badName = validateContactPayload({
    name: 'A',
    email: 'ada@computing.org',
    message: 'Valid message length here.',
  });
  assert.equal(badName.valid, false);

  const badMsg = validateContactPayload({
    name: 'Alan Turing',
    email: 'alan@turing.ac.uk',
    message: 'Too short',
  });
  assert.equal(badMsg.valid, false);
});

test('portfolio data invariants: max 3 featured projects, valid slugs, every skill backed by a project', () => {
  assert.equal(featuredProjects.length, 3);
  assert.deepEqual(
    featuredProjects.map((p) => p.slug),
    ['staysmart', 'ai-career-copilot', 'simplex-assembler-emulator']
  );

  for (const project of projectsConfig) {
    assert.ok(getProjectBySlug(project.slug), `Missing slug lookup for ${project.slug}`);
  }

  for (const skill of allSkills) {
    assert.ok(skill.projects.length > 0, `Skill ${skill.name} has no proving project`);
    assert.notEqual(skill.name.toLowerCase(), 'embeddings');
    for (const slug of skill.projects) {
      assert.ok(getProjectBySlug(slug), `Skill ${skill.name} links to unknown slug ${slug}`);
    }
  }
});

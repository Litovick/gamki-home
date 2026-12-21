import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEMO_SLIDES,
  DEMO_SLIDES_AFTER_WATCH,
  DEMO_SLIDES_BEFORE_WATCH,
  PRESENTATION_NAV_ITEMS,
  getAdjacentSlideIndex,
  resolveSlideKeyDirection,
} from './presentationLogic';

test('defines all 11 demo slides in exact presentation order split cleanly around #widget-watch', () => {
  assert.equal(DEMO_SLIDES.length, 11);
  assert.equal(DEMO_SLIDES_BEFORE_WATCH.length, 7);
  assert.equal(DEMO_SLIDES_AFTER_WATCH.length, 4);
  assert.deepEqual(
    DEMO_SLIDES.map((s) => s.clip),
    [
      '1-welcome',
      '8-quiz',
      '2-opps',
      '3-roadmap',
      '4-care',
      '10-sky',
      '5-away',
      '6-nag',
      '9-community',
      '11-me',
      '7-grad',
    ]
  );
  assert.equal(DEMO_SLIDES_BEFORE_WATCH[6].title, '미접속 표정');
  assert.equal(DEMO_SLIDES_AFTER_WATCH[0].title, '마감 조르기');
});

test('maps presentation dropdown items ①~⑧ to the exact section IDs', () => {
  assert.deepEqual(
    PRESENTATION_NAV_ITEMS.map((item) => item.id),
    [
      'stay',
      'revolving',
      'questions',
      'interview',
      'survey',
      'safari',
      'persona',
      'empathy',
      'pov',
      'ideate',
      'idea',
      'intro-video',
      'test',
      'next',
    ]
  );
});

test('resolves slide keyboard shortcuts only when focus is outside interactive controls', () => {
  assert.equal(resolveSlideKeyDirection({ key: 'ArrowDown' }), 'next');
  assert.equal(resolveSlideKeyDirection({ key: 'PageDown' }), 'next');
  assert.equal(resolveSlideKeyDirection({ key: ' ' }), 'next');
  assert.equal(resolveSlideKeyDirection({ key: 'ArrowUp' }), 'prev');
  assert.equal(resolveSlideKeyDirection({ key: 'PageUp' }), 'prev');

  // Ignored on buttons, inputs, links, sliders, or modifier keys
  assert.equal(
    resolveSlideKeyDirection({ key: ' ', targetTagName: 'BUTTON' }),
    null
  );
  assert.equal(
    resolveSlideKeyDirection({ key: 'ArrowDown', targetTagName: 'INPUT' }),
    null
  );
  assert.equal(
    resolveSlideKeyDirection({ key: 'ArrowUp', targetRole: 'slider' }),
    null
  );
  assert.equal(
    resolveSlideKeyDirection({ key: 'ArrowDown', ctrlKey: true }),
    null
  );
  assert.equal(
    resolveSlideKeyDirection({ key: ' ', isContentEditable: true }),
    null
  );
});

test('computes next and previous slide indices accurately from section tops', () => {
  const tops = [0, 900, 1800, 2700];
  assert.equal(getAdjacentSlideIndex(tops, 0, 'next'), 1);
  assert.equal(getAdjacentSlideIndex(tops, 905, 'next'), 2);
  assert.equal(getAdjacentSlideIndex(tops, 2700, 'next'), null);

  assert.equal(getAdjacentSlideIndex(tops, 0, 'prev'), null);
  assert.equal(getAdjacentSlideIndex(tops, 900, 'prev'), 0);
  assert.equal(getAdjacentSlideIndex(tops, 1810, 'prev'), 1);
  assert.equal(getAdjacentSlideIndex(tops, 2690, 'prev'), 2);
});

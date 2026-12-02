import test from "node:test";
import assert from "node:assert/strict";
import { renderShowcase, showcaseIcon } from "../src/lib/showcases/renderer.ts";
test("showcase renders real formatted content without a publication or account", () => {
  const result = renderShowcase([{type:"paragraph",content:[{type:"text",text:"A real document",marks:[{type:"bold"}]}]}]);
  assert.match(result.segments[0], /<strong>A real document<\/strong>/);
  assert.doesNotMatch(result.segments[0], /contenteditable|\/p\//);
});
test("showcase uses catalog icons without substituting invented icons", () => {
  assert.match(showcaseIcon("boldtext")!, /^\/viewer-assets\//);
  assert.equal(showcaseIcon("not-a-real-icon"), undefined);
});

// 索引・解説・サンプルの対応、相対リンク、マニフェストの食い違いを確認する。--links を付けると外部URLも調べる。
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skill = join(root, 'skills/ui-katachi');
const read = (path) => readFileSync(path, 'utf8');
const errors = [];
const expect = (ok, message) => { if (!ok) errors.push(message); };

const portable = JSON.parse(read(join(root, 'plugin.json')));
const claude = JSON.parse(read(join(root, '.claude-plugin/plugin.json')));
for (const key of ['name', 'version', 'description', 'license']) expect(portable[key] === claude[key], `plugin.jsonの${key}が2つのマニフェストで違います`);

const main = read(join(skill, 'SKILL.md'));
const description = main.match(/^description: (.+)$/m)?.[1] ?? '';
expect(description.length > 0 && description.length <= 1024, `SKILL.mdのdescriptionが${description.length}文字です（1〜1024）`);
// 引用符なしの「: 」はYAMLとして不正になり、説明が読まれずスキルが自動で起動しなくなる
expect(/^"[^"]*"$/.test(description) || !/: | #/.test(description), 'SKILL.mdのdescriptionに「: 」か「 #」があります。引用符で囲んでください');
expect(main.split('\n').length <= 500, 'SKILL.mdが500行を超えています');

const names = (dir, extension) => readdirSync(join(skill, dir)).filter((file) => file.endsWith(extension)).map((file) => file.slice(0, -extension.length)).sort();
const guides = names('references/patterns', '.md');
const samples = names('assets/examples', '.html');
expect(guides.join() === samples.join(), `解説とサンプルが対応していません: ${guides} / ${samples}`);
for (const name of guides) {
  expect(main.includes(`(references/patterns/${name}.md)`) && main.includes(`(assets/examples/${name}.html)`), `${name}がSKILL.mdの索引にありません`);
}

const documents = [join(root, 'README.md'), join(skill, 'SKILL.md'), join(skill, 'references/principles.md'), join(skill, 'references/guidelines.md'), join(skill, 'references/standards.md'), join(skill, 'references/design-process.md'), join(skill, 'references/business-systems.md'), join(skill, 'references/ui-text.md'), ...guides.map((name) => join(skill, 'references/patterns', `${name}.md`))];
const external = new Set();
for (const path of documents) {
  for (const [, link] of read(path).matchAll(/\]\(([^)\s]+)\)/g)) {
    if (link.startsWith('http')) external.add(link);
    else if (link.startsWith('#')) expect([...read(path).matchAll(/^#+ (.+?)\r?$/gm)].some(([, title]) => title.toLowerCase().replace(/[^\p{L}\p{N}\- ]/gu, '').replaceAll(' ', '-') === link.slice(1)), `${path}: 見出しがありません ${link}`);
    else expect(existsSync(resolve(dirname(path), link)), `${path}: リンク先がありません ${link}`);
  }
}
const screens = names('assets/screens', '.html');
for (const name of screens) expect(main.includes(`(assets/screens/${name}.html)`), `画面サンプル${name}がSKILL.mdにありません`);
for (const [dir, name] of [...samples.map((name) => ['assets/examples', name]), ...screens.map((name) => ['assets/screens', name])]) {
  const html = read(join(skill, dir, `${name}.html`));
  expect(!/(?:ました|ます|ません)。?（サンプル/.test(html), `${name}.html: 通知に「（サンプル）」が付いています`);
  expect(!/(?<![次前先])へ戻[るり]/.test(html), `${name}.html: 「へ戻る」は「に戻る」にします`);
  for (const [, label] of html.matchAll(/<button[^>]*>(?:<svg[\s\S]*?<\/svg>)?((?:保存|登録|削除|変更|送信|確認|検索|編集|[^<]*を(?:保存|登録|削除|変更|送信|確認|確定))する)<\/button>/g)) expect(false, `${name}.html: ボタン「${label}」の「する」は省きます`);
  expect(!/<a [^>]*>[^<]*こちら[^<]*<\/a>/.test(html), `${name}.html: リンクの「こちら」は、行き先が分かる言葉にします`);
  expect(!/メールアドレスを確認してください|正しい形式で|よろしいですか/.test(html), `${name}.html: 直し方が分からない文言があります`);
  const ids = [...html.matchAll(/\sid="([^"$]+)"/g)].map((match) => match[1]);
  expect(new Set(ids).size === ids.length, `${name}.html: idが重複しています`);
  for (const [, image] of html.matchAll(/\ssrc="((?:\.\.\/examples\/)?img\/[^"$]+)"/g)) expect(existsSync(join(skill, dir, image)), `${name}.html: 画像がありません ${image}`);
  for (const [, attribute, value] of html.matchAll(/\s(for|aria-labelledby|aria-describedby)="([^"$]+)"/g)) {
    for (const id of value.split(' ')) expect(ids.includes(id), `${name}.html: ${attribute}の参照先 ${id} がありません`);
  }
}

if (process.argv.includes('--links')) {
  await Promise.all([...external].map(async (url) => {
    try {
      const response = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) });
      expect(response.ok, `${response.status} ${url}`);
    } catch (error) { errors.push(`${error.name} ${url}`); }
  }));
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${guides.length}部品、画面サンプル${screens.length}件、外部リンク${external.size}件${process.argv.includes('--links') ? '（接続確認済み）' : ''}`);

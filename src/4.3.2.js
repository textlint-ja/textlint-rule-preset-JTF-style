// LICENSE : MIT
"use strict";
/*
4.3.2.大かっこ［］
コンピューターの画面用語などの特殊な表記で使用します。
全角の大かっこを使用します
 */
import { isUserWrittenNode } from "./util/node-util";
import { checkPair } from "./util/pair-checker";
import { matchCaptureGroupAll } from "match-index";
import { japaneseRegExp } from "./util/regexp";
// 半角のかっこ[]は使用しないで全角のかっこを使用する
// 対になっているかっこは片方だけが全角にならないように、中身に和文を含むか直前が和文なら両方を対象にする
const pairRegExp = new RegExp(
    `(?<=${japaneseRegExp.source})\\[[^\\[\\]]*\\]|\\[(?!\\s)[^\\[\\]]*${japaneseRegExp.source}[^\\[\\]]*\\]`,
    "g"
);
// 対になっていないかっこは、直前が和文なら対象にする
const matchRegExp = new RegExp(`(?:${japaneseRegExp.source})([\\[\\]])`, "g");

const replaceSymbol = (symbol) => {
    var newSymbol = {
        "[": "［",
        "]": "］"
    }[symbol];
    if (!newSymbol) {
        throw new Error("fail to replace symbol");
    }
    return newSymbol;
};
function reporter(context) {
    let { Syntax, RuleError, report, fixer, getSource } = context;
    const pairChecker = checkPair(context, { left: "［", right: "］" });
    return {
        ...pairChecker,
        [Syntax.Str](node) {
            pairChecker[Syntax.Str](node);
            const text = getSource(node);
            // 半角の大かっこがないなら、マッチしない
            if (text.indexOf("[") === -1 && text.indexOf("]") === -1) {
                return;
            }
            if (!isUserWrittenNode(node, context)) {
                return;
            }
            const indexes = new Set();
            for (const match of text.matchAll(pairRegExp)) {
                indexes.add(match.index).add(match.index + match[0].length - 1);
            }
            matchCaptureGroupAll(text, matchRegExp).forEach(({ index }) => indexes.add(index));
            indexes.forEach((index) => {
                report(
                    node,
                    new RuleError("半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。", {
                        index: index,
                        fix: fixer.replaceTextRange([index, index + 1], replaceSymbol(text[index]))
                    })
                );
            });
        }
    };
}
module.exports = {
    linter: reporter,
    fixer: reporter
};

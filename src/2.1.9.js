// LICENSE : MIT
"use strict";
/*
2.1.9.アルファベット
アルファベットは「半角」で表記します。
用途によっては全角を許容します。
ただし、表記をできるだけ統一するため、特別な理由がない限り半角での表記を原則とします。
 */
import { isUserWrittenNode } from "./util/node-util";
import moji from "moji";
// "５ｍ"や"ｅ－ｍａｉｌ"のように英数字とつながっていない、小文字1文字だけの全角アルファベット
// "しませｎ"のような入力ミスの可能性がある
const SINGLE_LOWERCASE = /(?<![\w０-９Ａ-Ｚａ-ｚ][－-]?)[ａ-ｚ](?![－-]?[\w０-９Ａ-Ｚａ-ｚ])/;
const FULL_WIDTH_ALPHABET = new RegExp(`(?<single>${SINGLE_LOWERCASE.source})|[Ａ-Ｚａ-ｚ]+`, "g");
function toHankaku(string) {
    return moji(string).convert("ZE", "HE").toString();
}
function reporter(context) {
    let { Syntax, RuleError, report, fixer, getSource } = context;
    return {
        [Syntax.Str](node) {
            const source = getSource(node);
            // 全角アルファベットがないなら、マッチしない
            if (!/[Ａ-Ｚａ-ｚ]/.test(source)) {
                return;
            }
            if (!isUserWrittenNode(node, context)) {
                return;
            }
            for (const match of source.matchAll(FULL_WIDTH_ALPHABET)) {
                const index = match.index;
                const text = match[0];
                const fix = fixer.replaceTextRange([index, index + text.length], toHankaku(text));
                // 入力ミスを機械的に半角にするとミスに気づきにくくなるため、自動修正はせずに候補として示す
                const correction = match.groups.single
                    ? { suggestions: [{ id: "hankaku", message: "半角にする", fix }] }
                    : { fix };
                report(node, new RuleError("アルファベットは「半角」で表記します。", { index, ...correction }));
            }
        }
    };
}
module.exports = {
    linter: reporter,
    fixer: reporter
};

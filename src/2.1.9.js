// LICENSE : MIT
"use strict";
/*
2.1.9.アルファベット
アルファベットは「半角」で表記します。
用途によっては全角を許容します。
ただし、表記をできるだけ統一するため、特別な理由がない限り半角での表記を原則とします。
 */
import { isUserWrittenNode } from "./util/node-util";
import { matchCaptureGroupAll } from "match-index";
import moji from "moji";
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
            const matchRegExp = /([Ａ-Ｚａ-ｚ]+)/;
            matchCaptureGroupAll(source, matchRegExp).forEach((match) => {
                const { index, text } = match;
                const fix = fixer.replaceTextRange([index, index + text.length], toHankaku(text));
                // 小文字1文字だけのときは、"しませｎ"のような入力ミスの可能性がある
                // 機械的に半角にするとミスに気づきにくくなるため、自動修正はせずに候補として示す
                // ただし、"５ｍ"のように英数字とつながるときは、入力ミスとは考えにくいので修正する
                const isIsolatedLowercase =
                    /^[ａ-ｚ]$/.test(text) &&
                    !/[0-9a-zA-Z０-９－-]/.test(source.charAt(index - 1) + source.charAt(index + 1));
                report(
                    node,
                    new RuleError("アルファベットは「半角」で表記します。", {
                        index,
                        ...(isIsolatedLowercase
                            ? { suggestions: [{ id: "hankaku", message: "半角にする", fix }] }
                            : { fix })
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

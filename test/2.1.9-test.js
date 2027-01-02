// LICENSE : MIT
"use strict";
import TextLintTester from "textlint-tester";
import rule from "../src/2.1.9";
var tester = new TextLintTester();
tester.run("2.1.9.アルファベット", rule, {
    valid: [
        "ABC",
        "これはABCの歌",
        "_ＡＢＣ_" // Strではない
    ],
    invalid: [
        {
            text: "ＡＢＣ",
            ouput: "ABC",
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 1
                }
            ]
        },
        {
            text: "これはＡＢＣ全角",
            output: "これはABC全角",
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 4
                }
            ]
        },
        {
            text: "これはａｂｃ全角",
            output: "これはabc全角",
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 4
                }
            ]
        },
        {
            // 大文字と小文字が続くときは、まとめて1つのエラーにする
            text: "これはＪａｖａＳｃｒｉｐｔの本",
            output: "これはJavaScriptの本",
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 4
                }
            ]
        },
        {
            // 小文字1文字だけのときは、入力ミスの可能性があるので自動修正せずに候補として示す
            // テンプレートリテラルにして、全件が修正されるfixtures/input.mdの対象から外す
            text: `保存されませｎ。`,
            output: `保存されませｎ。`,
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 7,
                    suggestions: [
                        {
                            id: "hankaku",
                            message: "半角にする",
                            output: `n`
                        }
                    ]
                }
            ]
        },
        {
            // ハイフンの先が英数字でなければ、つながっているとはみなさずに候補として示す
            text: `保存されませｎ-副題-`,
            output: `保存されませｎ-副題-`,
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 7,
                    suggestions: [
                        {
                            id: "hankaku",
                            message: "半角にする",
                            output: `n`
                        }
                    ]
                }
            ]
        },
        {
            // ハイフンで英数字とつながる小文字1文字は、単語の一部なので自動修正する
            text: "ｅ－ｍａｉｌを送る",
            output: "e－mailを送る",
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 1
                },
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 3
                }
            ]
        },
        {
            // 英数字とつながる小文字1文字は、単位などなので自動修正する
            text: "長さは5ｍです",
            output: "長さは5mです",
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 5
                }
            ]
        },
        {
            // 大文字1文字だけのときは、自動修正する
            text: "これはＡ全角",
            output: "これはA全角",
            errors: [
                {
                    message: "アルファベットは「半角」で表記します。",
                    line: 1,
                    column: 4
                }
            ]
        }
    ]
});

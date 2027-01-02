// LICENSE : MIT
"use strict";
import TextLintTester from "textlint-tester";
import rule from "../src/4.3.2";
var tester = new TextLintTester();
tester.run("4.3.2.大かっこ［］", rule, {
    valid: [
        "［ファイル］メニュー",
        "- [ ] TODO",
        "[link](http://example.com)",
        "[File]をクリック",
        "Ctrl-[ および Ctrl-]"
    ],
    invalid: [
        {
            // 開きかっこがない
            text: "これはテストです］",
            errors: [
                {
                    message: "］の対となる［が見つかりません。［］",
                    line: 1,
                    column: 9
                }
            ]
        },
        {
            // 閉じかっこが1つ多い
            text: "［見出し］］",
            errors: [
                {
                    message: "］の対となる［が見つかりません。［］",
                    line: 1,
                    column: 6
                }
            ]
        },
        {
            // 閉じかっこがない
            text: "これは［テストです",
            errors: [
                {
                    message: "［の対となる］が見つかりません。［］",
                    line: 1,
                    column: 4
                }
            ]
        },
        {
            // 段落をまたぐかっこは対にならない
            text: "［前の段落\n\n次の段落］",
            errors: [
                {
                    message: "［の対となる］が見つかりません。［］",
                    line: 1,
                    column: 1
                },
                {
                    message: "］の対となる［が見つかりません。［］",
                    line: 3,
                    column: 5
                }
            ]
        },
        {
            // 半角かっこ Markdown的に意味を持つので片方ずつ
            text: "半角[かっこ",
            output: "半角［かっこ",
            errors: [
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 3
                }
            ]
        },
        {
            // 半角かっこ Markdown的に意味を持つので片方ずつ
            text: "半角]かっこ",
            output: "半角］かっこ",
            errors: [
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 3
                }
            ]
        },
        {
            text: "[ファイル]をクリック",
            output: "［ファイル］をクリック",
            errors: [
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 1
                },
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 6
                }
            ]
        },
        {
            text: "1. [ファイル]をクリック",
            output: "1. ［ファイル］をクリック",
            errors: [
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 4
                },
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 9
                }
            ]
        },
        {
            text: "[ファイル1]をクリック",
            output: "［ファイル1］をクリック",
            errors: [
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 1
                },
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 7
                }
            ]
        },
        {
            text: "画面の[File]をクリック",
            output: "画面の［File］をクリック",
            errors: [
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 4
                },
                {
                    message: "半角の大かっこ[]が使用されています。全角のかっこ［］を使用してください。",
                    column: 9
                }
            ]
        }
    ]
});

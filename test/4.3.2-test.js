// LICENSE : MIT
"use strict";
import TextLintTester from "textlint-tester";
import rule from "../src/4.3.2";
var tester = new TextLintTester();
tester.run("4.3.2.大かっこ［］", rule, {
    valid: ["［ファイル］メニュー", "- [ ] TODO", "[link](http://example.com)"],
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
        }
    ]
});

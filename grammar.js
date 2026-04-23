module.exports = grammar({
  name: "carrot",

  extras: ($) => [/\s/, $.comment],

  word: ($) => $.identifier,

  conflicts: ($) => [[$.primary, $.function_call]],

  rules: {
    program: ($) => repeat($.statement),

    comment: ($) => token(seq("//", /.*/)),

    statement: ($) =>
      choice(
        seq($.let_stmt, ";"),
        seq($.assign_stmt, ";"),
        seq($.expression, optional(";")),
      ),

    let_stmt: ($) =>
      seq(
        "let",
        field("name", $.identifier),
        "=",
        field("value", $.expression),
      ),

    assign_stmt: ($) =>
      seq(field("name", $.identifier), "=", field("value", $.expression)),

    block_expr: ($) =>
      seq("{", repeat($.inner_statement), optional($.block_tail), "}"),

    inner_statement: ($) =>
      choice(
        seq($.let_stmt, ";"),
        seq($.assign_stmt, ";"),
        seq($.expression, ";"),
      ),

    block_tail: ($) => choice($.return_expr, $.bare_expr),

    return_expr: ($) => seq("return", $.expression, ";"),

    bare_expr: ($) => $.expression,

    expression: ($) => choice($.primary, $.binary_expr),

    binary_expr: ($) =>
      choice(
        prec.left(
          3,
          seq(
            field("left", $.expression),
            field("operator", choice("*", "/")),
            field("right", $.expression),
          ),
        ),
        prec.left(
          2,
          seq(
            field("left", $.expression),
            field("operator", choice("+", "-")),
            field("right", $.expression),
          ),
        ),
        prec.left(
          1,
          seq(
            field("left", $.expression),
            field("operator", choice("==", "!=", "<=", "<", ">=", ">")),
            field("right", $.expression),
          ),
        ),
      ),

    primary: ($) =>
      choice(
        $.if_expr,
        $.while_expr,
        $.block_expr,
        $.literal,
        $.function_call,
        $.identifier,
        $.parenthesized_expr,
      ),

    if_expr: ($) =>
      seq(
        "if",
        field("condition", $.expression),
        field("consequence", $.block_expr),
        optional(
          seq("else", field("alternative", choice($.if_expr, $.block_expr))),
        ),
      ),

    while_expr: ($) =>
      seq(
        "while",
        field("condition", $.expression),
        field("body", $.block_expr),
      ),

    parenthesized_expr: ($) => seq("(", $.expression, ")"),

    literal: ($) => choice($.boolean, $.null, $.blob, $.float, $.text),

    boolean: ($) => choice("true", "false"),

    null: ($) => "null",

    float: ($) =>
      token(
        seq(optional(choice("-", "+")), /[0-9]+/, optional(seq(".", /[0-9]+/))),
      ),

    text: ($) => token(seq('"', repeat(choice(/[^"\\]/, /\\./)), '"')),

    blob: ($) => token(seq("0x", /[0-9a-fA-F]+/)),

    identifier: ($) => /[a-zA-Z_][a-zA-Z0-9_]*/,

    function_call: ($) =>
      seq(
        field("function", $.identifier),
        "(",
        optional(seq($.expression, repeat(seq(",", $.expression)))),
        ")",
      ),
  },
});

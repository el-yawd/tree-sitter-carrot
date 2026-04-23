; Keywords
"let" @keyword
"if" @keyword
"else" @keyword
"while" @keyword
"return" @keyword

; Literals
(boolean) @boolean
(null) @constant.builtin
(float) @number
(text) @string
(blob) @number.special

; Functions
(function_call
  function: (identifier) @function)

; Variables
(identifier) @variable

; Operators
"+" @operator
"-" @operator
"*" @operator
"/" @operator
"==" @operator
"!=" @operator
"<=" @operator
"<" @operator
">=" @operator
">" @operator
"=" @operator

; Punctuation
";" @punctuation.delimiter
"," @punctuation.delimiter
"{" @punctuation.bracket
"}" @punctuation.bracket
"(" @punctuation.bracket
")" @punctuation.bracket

; Comments
(comment) @comment

# Naming Conventions and Coding Standards

Naming conventions and coding standards are simple rules for writing code that is easy to read, understand, and maintain.

## Why are naming conventions important?

Good names help developers understand code quickly.

```js
// Difficult to understand
const d = 20;

// Easy to understand
const totalDays = 20;
```

Good naming conventions:

- Make code easier to read.
- Reduce mistakes.
- Help teams work together.
- Make code easier to search and update.
- Make applications easier to maintain.
- Help new developers understand a project faster.

Coding standards are broader rules for formatting and writing code, such as indentation, spacing, comments, error handling, file names, and testing.

## Common naming conventions

| Convention | Example | Common use |
|---|---|---|
| camelCase | `userName`, `totalPrice` | Variables and functions in JavaScript, TypeScript, Java, and many other languages |
| PascalCase | `UserProfile`, `ShoppingCart` | Classes, components, and constructors |
| snake_case | `user_name`, `total_price` | Python variables and database names |
| SCREAMING_SNAKE_CASE | `MAX_USERS`, `API_URL` | Constants |
| kebab-case | `user-profile.js`, `main-content.css` | File names and URLs |

### camelCase

In camelCase:

- The first word starts with a lowercase letter.
- Every later word starts with an uppercase letter.
- There are no spaces or hyphens.

Examples:

```text
firstName
totalAmount
getUserDetails
```

camelCase is commonly used in JavaScript, React.js, Node.js, Java, C#, and many other languages.

Example in JavaScript:

```js
const firstName = "Aisha";

function getUserDetails() {
    return firstName;
}
```

Example in Java:

```java
String firstName = "Aisha";

String getUserDetails() {
    return firstName;
}
```

## Technology-specific conventions

### JavaScript

JavaScript normally uses:

- camelCase for variables and functions.
- PascalCase for constructor functions and classes.
- SCREAMING_SNAKE_CASE for constants.
- kebab-case for file names in many projects.

```js
const userName = "Aisha";
const MAX_USERS = 100;

function getUserName() {
    return userName;
}

class UserAccount {
}
```

JavaScript is case-sensitive, so `userName` and `username` are different names.

### React.js

React commonly follows JavaScript conventions:

- camelCase for variables, functions, props, and normal HTML attributes.
- PascalCase for component names.
- PascalCase or kebab-case for component file names, depending on the project.
- Hooks begin with `use`, such as `useState` or `useUser`.

```jsx
function UserProfile({ userName }) {
    return <h1>Hello, {userName}</h1>;
}

export default UserProfile;
```

In JSX, components use PascalCase, while regular HTML elements use lowercase:

```jsx
<UserProfile />
<div>Content</div>
```

### Node.js

Node.js generally uses JavaScript conventions:

- camelCase for variables and functions.
- PascalCase for classes.
- SCREAMING_SNAKE_CASE for environment variables.
- Use meaningful module and route names.
- Keep asynchronous functions and promise handling clear.

```js
const PORT = 3001;

async function getUserById(userId) {
    // Database or API work
}
```

Example environment variable:

```text
DATABASE_URL
API_KEY
```

### Python

Python usually follows PEP 8 conventions:

- snake_case for variables, functions, and methods.
- PascalCase for classes.
- SCREAMING_SNAKE_CASE for constants.
- Module names usually use lowercase words, often with underscores.
- Indent code with four spaces.

```python
user_name = "Aisha"
MAX_USERS = 100

def get_user_details():
    return user_name

class UserAccount:
    pass
```

Python is case-sensitive:

```python
user_name = "Aisha"
username = "Other"
```

These are two different variables.

### Java

Java commonly uses:

- camelCase for variables and methods.
- PascalCase for classes and interfaces.
- SCREAMING_SNAKE_CASE for constants.
- Packages usually use lowercase names.
- Class names normally match their file names.

```java
public class UserAccount {
    public static final int MAX_USERS = 100;

    private String userName;

    public String getUserName() {
        return userName;
    }
}
```

The public class `UserAccount` should normally be in a file named `UserAccount.java`.

## Naming guidelines

Use names that describe the purpose of a value or action.

### Variables

Use nouns or clear descriptions:

```js
const userName = "Aisha";
const totalAmount = 500;
```

Avoid unclear names:

```js
const x = "Aisha";
const data = 500;
```

### Functions and methods

Use verbs because functions perform actions:

```js
getUser()
calculateTotal()
saveOrder()
```

Avoid names that do not explain the action:

```js
process()
handle()
doStuff()
```

These names may be acceptable only when the surrounding code makes their purpose obvious.

### Booleans

Boolean names should read like a yes/no question:

```js
isLoggedIn
hasPermission
canEdit
isLoading
```

### Constants

Use SCREAMING_SNAKE_CASE when the language or project convention requires it:

```js
const MAX_LOGIN_ATTEMPTS = 3;
```

### Avoid abbreviations

Use clear names unless the abbreviation is widely understood:

```js
const customerId = 10;
```

Better than:

```js
const cust = 10;
const cId = 10;
```

## Coding standards

Coding standards define how code should be formatted and organized.

### Basic rules

- Use consistent indentation.
- Use consistent quotes and semicolon rules.
- Leave clear spacing around operators.
- Keep lines reasonably short.
- Give files, classes, functions, and variables meaningful names.
- Use comments only when needed.
- Avoid repeating the same code when a reusable function is possible.
- Handle errors instead of ignoring them.
- Validate user input.
- Do not expose passwords, API keys, or secrets.
- Follow the existing project style.

Example:

```js
// Consistent and easy to read
function calculateTotal(price, quantity) {
    return price * quantity;
}
```

Avoid inconsistent or difficult-to-read code:

```js
function calculateTotal(price,quantity){return price*quantity}
```

### Comments

Comments should explain why code exists or why a particular decision was made. They should not repeat code.

```js
// Retry once because the database may temporarily lose its connection.
```

### Formatting tools

Teams often use tools to apply consistent formatting:

- Prettier for JavaScript and TypeScript.
- ESLint for JavaScript linting.
- Pylint or Ruff for Python.
- Checkstyle or SpotBugs for Java.
- EditorConfig for shared editor settings.

## Loose typing and strict typing

The terms “loose typing” and “strict typing” can be confusing. They are often used in relation to dynamic typing and static typing.

### Dynamically typed or loosely typed languages

A dynamically typed language checks and decides variable types while the program is running.

JavaScript and Python are examples.

```js
let value = 10;
value = "Hello";
```

JavaScript allows `value` to contain a number first and a string later.

```python
value = 10
value = "Hello"
```

Python also allows the variable to change type.

Advantages:

- Quick and simple to write.
- Flexible.
- Less code for small applications.

Disadvantages:

- Type mistakes may appear while the program is running.
- Larger applications can be harder to understand.
- Tests are especially important.

Some people use “loose typing” to mean weak typing, where a language automatically converts values between types.

For example:

```js
"5" + 2; // "52"
"5" - 2; // 3
```

JavaScript performs automatic conversion in these examples.

### Statically typed or strictly typed languages

A statically typed language requires types to be known or checked before the program runs.

Java is an example:

```java
int age = 20;
String name = "Aisha";
```

This code cannot later store text in the `age` variable.

TypeScript is a strongly typed layer on top of JavaScript:

```typescript
let age: number = 20;
let name: string = "Aisha";
```

Advantages:

- Errors are often found before the program runs.
- Code is easier to understand in large projects.
- Editors can provide better suggestions.
- Refactoring is safer.

Disadvantages:

- More type declarations may be required.
- Development can feel slower at the beginning.
- Type rules must be learned.

Strict typing does not automatically mean that a language is safe from every mistake. It mainly means that the language checks or enforces type rules more strictly.

### Dynamic versus static

| Feature | Dynamically typed | Statically typed |
|---|---|---|
| When are types checked? | Usually while the program runs | Usually while compiling or checking code |
| Example languages | JavaScript, Python | Java, C#, TypeScript (with type checking) |
| Variable type can change? | Often yes | Usually no, unless a union or another feature allows it |
| Errors found | Often during execution | Often before execution |
| Setup | Usually less type code | Usually more type information |

## Case-sensitive and case-insensitive languages

Case-sensitive means that uppercase and lowercase letters are treated as different.

For example:

```js
const name = "Aisha";
const Name = "Rahul";
```

`name` and `Name` are different variables.

Common case-sensitive languages include:

- JavaScript
- TypeScript
- Python
- Java
- C
- C++
- C#

Example in Python:

```python
count = 1
Count = 2
```

These are two different variables.

Case-insensitive means that uppercase and lowercase letters are treated as the same for some or all identifiers.

SQL is commonly case-insensitive for keywords:

```sql
SELECT * FROM users;
select * from users;
```

These keywords are equivalent. Database object names and their case behavior can depend on the database system.

Some older BASIC dialects are also case-insensitive.

Case sensitivity can affect:

- Variable names.
- Function names.
- Class names.
- File names on some operating systems.
- URLs and database identifiers, depending on the technology.

Always check the project's language and platform rules.

## Important naming example

The following names refer to the same words but are written differently:

```text
camelCase:       userName
PascalCase:      UserName
snake_case:      user_name
kebab-case:      user-name
SCREAMING_SNAKE_CASE: USER_NAME
```

Do not mix conventions inside a project unless the convention specifically requires it.

## Simple best practices

1. Choose names that explain their purpose.
2. Use the convention required by the language and project.
3. Be consistent.
4. Avoid single-letter names, except for short loops or well-known mathematics.
5. Use verbs for functions.
6. Use nouns for variables and objects.
7. Use `is`, `has`, or `can` for booleans.
8. Avoid unclear abbreviations.
9. Keep functions small and focused.
10. Follow the team's existing coding standards.

## Final summary

- Naming conventions make code easier to understand.
- Coding standards make code consistent.
- camelCase starts with lowercase and capitalizes later words.
- JavaScript, React.js, Node.js, and Java commonly use camelCase.
- Python commonly uses snake_case.
- Strict or static typing checks types before or during compilation.
- Loose or dynamic typing decides types while code runs.
- Case-sensitive languages treat `name` and `Name` as different.
- Good conventions and standards save time and reduce bugs.

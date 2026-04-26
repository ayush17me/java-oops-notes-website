# Java OOP - Comprehensive Notes (Part 1)

> **Topics Covered:** Introduction · Classes & Objects · Memory · Static Keyword · Constructors · `this` Keyword · `final` Keyword · Access Modifiers

---

## 1. Java Introduction & Program Structure

### 1.1 What is a Class?

A **class** is a logical template (blueprint) that defines the **properties** (fields) and **behaviors** (methods) that objects of that type will have.

```
<access_specifier> class ClassName {
    // member variables
    // class methods
}
```

### 1.2 The `main` Method

Every Java application must contain a `main` method - it is the **entry point** of the program.

```java
public static void main(String[] args)
```

| Keyword    | Why?                                                       |
|------------|------------------------------------------------------------|
| `public`   | JVM can execute the method from anywhere                   |
| `static`   | No need to create an object to invoke it                   |
| `void`     | Does not return any value                                  |
| `String[]` | JVM passes command-line arguments as a String array        |

### 1.3 First Program

```java
class HelloWorld {
    public static void main(String args[]) {
        System.out.println("Hello World");
    }
}
```

> [!NOTE]
> If the class is declared `public`, the file name **must** match the class name (e.g., `HelloWorld.java`). `private` is not allowed for a top-level class.

---

## 2. Classes & Objects

### 2.1 Core Concepts

| Term               | Meaning                                                                 |
|--------------------|-------------------------------------------------------------------------|
| **Class**          | Logical blueprint/template for creating objects                         |
| **Object**         | Physical instance of a class created at runtime                         |
| **Instance Variable** | Variable declared inside a class; each object gets its own copy      |
| **Instance Method**   | Method defined in a class; operates on instance variables             |
| **Reference Variable**| A variable that holds the memory address of an object               |

> **"Class is logical and Object is physical"**

### 2.2 Defining a Class

```java
public class Triangle {
    double base;       // instance variable
    double height;     // instance variable
    double area;       // instance variable

    void initialize(double b, double h) {  // method with parameters
        base = b;
        height = h;
    }

    public void display() {
        System.out.println("Base: " + base);
        System.out.println("Height: " + height);
        System.out.println("Area: " + area);
    }
}
```

### 2.3 Creating Objects - The `new` Operator

```java
Triangle myTriangle = new Triangle();   // Object creation
myTriangle.base = 10.0;                 // Accessing fields
myTriangle.initialize(10.0, 20.0);      // Calling methods
myTriangle.display();
```

**How `new` works:**

1. **Allocates memory** on the Heap for the new object at runtime.
2. **Initializes** all fields to their default values.
3. **Returns a reference** (memory address) to the object variable.

```java
A a1;               // Reference variable declared (no object yet)
// a1.show();       // ERROR - no object allocated
a1 = new A();       // Now object is created
System.out.println(a1);  // Prints: ClassName@hexHashCode
```

> [!IMPORTANT]
> A **reference variable** without `new` does **not** point to any object. Using it will cause a compile-time error.

### 2.4 Multiple Objects

Each `new` call creates a **separate memory space** with its own copy of instance variables:

```java
Triangle t1 = new Triangle();  // Object 1 - unique memory
Triangle t2 = new Triangle();  // Object 2 - separate memory
```

### 2.5 Object Composition (Object inside Object)

```java
class C {
    B b1 = new B();  // C contains a B object
    public void show() {
        System.out.println("I am in C");
        b1.show();   // Delegates to B
    }
}
```

> Each instance of `C` creates its own separate instance of `B`.

---

## 3. Memory Management

### 3.1 Object Memory Footprint

Objects consume memory on the **Heap**. The amount depends on the fields:

```java
class ExampleClass {
    int[] a = new int[100000];  // 100,000 × 4 bytes = 400,000 bytes
}
```

Total memory ≈ **400,000 bytes** (array) + **16 bytes** (JVM object header on 64-bit with compressed pointers).

### 3.2 Measuring Memory at Runtime

```java
Runtime runtime = Runtime.getRuntime();
long before = runtime.totalMemory() - runtime.freeMemory();
ExampleClass obj = new ExampleClass();
long after = runtime.totalMemory() - runtime.freeMemory();
System.out.println("Memory used: " + (after - before) + " bytes");
```

### 3.3 HashCode

```java
System.out.println(obj.hashCode());  // Returns hash of the memory address
```

---

## 4. Default Values of Data Types

When an object is created, all instance variables are assigned **default values** by the JVM:

| Data Type   | Default Value       | Size          |
|-------------|---------------------|---------------|
| `byte`      | `0`                 | 1 byte        |
| `short`     | `0`                 | 2 bytes       |
| `int`       | `0`                 | 4 bytes       |
| `long`      | `0L`                | 8 bytes       |
| `float`     | `0.0f`              | 4 bytes       |
| `double`    | `0.0`               | 8 bytes       |
| `boolean`   | `false`             | ~1 byte       |
| `char`      | `'\u0000'` (null)   | 2 bytes       |
| `String`    | `null`              | reference     |

---

## 5. Static Keyword

### 5.1 What is `static`?

The `static` keyword denotes that a member (variable/method) belongs to the **class itself**, not to any particular object.

> **Key Properties:**
> - Stored in the **Method Area** of JVM memory
> - Memory allocated **once per class**, shared across all instances
> - Accessible using the **class name** without creating an object
> - If one object modifies a static variable, the change is reflected **across all objects**

### 5.2 Static Variables

```java
class Svariable {
    static int var1;   // shared across all objects
    int var2;          // unique to each object
    double var3;       // unique to each object

    public static void main(String args[]) {
        Svariable t1 = new Svariable();
        Svariable t2 = new Svariable();

        t1.var1 = 5;
        System.out.println(t2.var1);  // OUTPUT: 5 (same memory!)

        var1 = 10;                    // Access without object
        System.out.println(t1.var1);  // OUTPUT: 10
        System.out.println(t2.var1);  // OUTPUT: 10

        ++t2.var1;
        System.out.println(t1.var1);  // OUTPUT: 11 (shared!)
    }
}
```

### 5.3 Static Methods

```java
class staticTest {
    static int var = 10;

    public static void display() {
        System.out.println("Value is " + var);
    }

    public static void main(String args[]) {
        display();  // Called without creating an object
    }
}
```

> [!NOTE]
> A non-static method **cannot** be called using the class name - you must create an object first.

### 5.4 Static Memory - Single Allocation Proof

```java
class staticMemory {
    static int Var = 100;

    static void printHashCode() {
        System.out.println("HashCode: " + System.identityHashCode(Var));
    }
}
// All calls to printHashCode() print the SAME hash → single memory allocation
```

### 5.5 Static Block

A block of code executed **once** when the class is loaded - **before** `main()` and before any object creation.

```java
class staticBlock {
    static int Var;

    static {
        Var = 42;
        System.out.println("Static block executed");  // Runs FIRST
    }

    public static void main(String[] args) {
        System.out.println("Main method executed");    // Runs SECOND
        System.out.println("Static variable: " + Var); // 42
    }
}
```

**Uses:**
- Initialize static variables with complex logic
- Load resources (drivers, configs) at startup

---

## 6. Constructors

### 6.1 What is a Constructor?

A **constructor** is a special member function used to **create and initialize** objects. It has:

- **Same name** as the class
- **No return type** (not even `void`)
- Invoked automatically via the `new` keyword
- Cannot be called explicitly like a method

### 6.2 Default Constructor

| Type                           | Description                                                   |
|--------------------------------|---------------------------------------------------------------|
| **Implicit Default Constructor** | Provided by compiler if NO constructor is defined             |
| **Explicit Default Constructor** | Defined by programmer with **no parameters**; replaces implicit |

```java
class Add {
    int a, b;

    Add() {   // Explicit default constructor
        System.out.println("Default constructor");
        a = 10;
        b = 20;
    }
}
```

### 6.3 Constructor vs Method

| Aspect        | Constructor                              | Method                              |
|---------------|------------------------------------------|-------------------------------------|
| **Purpose**   | Initialize an object                     | Perform a specific task             |
| **Name**      | Same as class name                       | Any valid name                      |
| **Return Type**| None (not even `void`)                  | Must have a return type             |
| **Invocation**| Automatically via `new`                  | Explicitly via object reference     |
| **Default**   | Compiler provides if none defined        | No default methods provided         |

> [!TIP]
> You **can** define a method with the same name as the class (it will have a return type like `void`). It's a regular method, not a constructor.

### 6.4 Parameterized Constructor

```java
class Triangle {
    double base, height;

    Triangle(double b, double h) {
        base = b;
        height = h;
    }

    double area() {
        return 0.5 * base * height;
    }
}

// Usage:
Triangle t1 = new Triangle(10.0, 6.0);
System.out.println("Area: " + t1.area());
```

### 6.5 Copy Constructor

A constructor that creates a new object by **copying data from another object** of the same class. Java does not provide one by default - you must define it yourself.

```java
class Copy {
    int a, b, d;

    Copy() { }  // Default

    Copy(int a1, int b1) {  // Parameterized
        a = a1;
        b = b1;
    }

    Copy(int d1, Copy c) {  // COPY CONSTRUCTOR
        a = c.a;            // Copy from existing object
        d = d1;
    }
}

// Usage:
Copy t1 = new Copy(10, 20);
Copy t2 = new Copy(12, t1);  // Copies t1.a into t2.a
```

**Cross-class copying is also possible:**

```java
class copy2 {
    int d, e;
    copy2(int d1, copy1 c) {  // Takes object of different class
        d = d1;
        e = c.a;              // Copies field from copy1 object
    }
}
```

### 6.6 Private Constructor

A constructor marked `private` prevents object creation from **outside the class**.

```java
class A {
    private int a = 10;
    public int b;

    public void show() {
        System.out.println("a=" + a + " b=" + b);
    }
}
```

> Used in design patterns like **Singleton** where only one instance should exist.

---

## 7. The `this` Keyword

`this` is a **reference variable** that refers to the **current object**. It has 6 major uses:

### 7.1 Referring to Instance Variables (Disambiguation)

When parameter names match instance variable names:

```java
class RGBColor {
    int Red, Green, Blue;

    RGBColor(int Red, int Green, int Blue) {
        this.Red = Red;      // this.Red → instance variable
        this.Green = Green;  // Red → local parameter
        this.Blue = Blue;
    }
}
```

### 7.2 Invoking Current Class Methods

```java
class Triangle {
    int base, height;

    void initialize(int b, int h) { base = b; height = h; }

    void show() {
        this.initialize(10, 6);  // Calls method of same object
        System.out.println("Base=" + base);
    }
}
```

### 7.3 Constructor Chaining

Use `this()` to call another constructor **of the same class**:

```java
class Triangle {
    int base, height;

    Triangle(int base, int height) {
        this.base = base;
        this.height = height;
        System.out.println("Parameterized Constructor");
    }

    Triangle() {
        this(10, 6);  // Calls parameterized constructor FIRST
        System.out.println("Default Constructor");
    }
}
```

### 7.4 Returning the Current Object

```java
int getObject() {
    return this.base;  // Returns value from current instance
}
```

### 7.5 Passing Current Object as Parameter

```java
void display(Triangle obj) {
    System.out.println("Base: " + obj.base);
}

void show() {
    display(this);  // Passes current object
}
```

### 7.6 Using `this` with Inner Classes

```java
class Outer {
    private String message = "Hello from Outer!";

    class Inner {
        String message = "Hello from Inside!";
        void display() {
            System.out.println(Outer.this.message);  // Outer's message
            System.out.println(this.message);         // Inner's message
        }
    }
}
```

---

## 8. The `final` Keyword

### 8.1 Final Variable (Constant)

Value **cannot be changed** after initialization:

```java
class Triangle {
    final int base = 10;

    void show() {
        // base = 20;  // COMPILE ERROR
    }
}
```

### 8.2 Final Reference Variable

The **reference** cannot change, but the **object's contents** can:

```java
final Triangle obj1 = new Triangle();
obj1.x = 20;           // ✅ Allowed (modifying content)
// obj1 = new Triangle();  // ❌ ERROR (changing reference)
```

### 8.3 Final Static Variable (Class Constant)

```java
class Circle {
    static final double PI = 3.14;  // Must be initialized at declaration
}
// Circle.PI = 3.14;  // ERROR - cannot modify
```

### 8.4 Other Uses of `final`

| Usage           | Effect                                      |
|-----------------|---------------------------------------------|
| `final` variable | Becomes a constant                          |
| `final` method   | Cannot be **overridden** by subclass        |
| `final` class    | Cannot be **inherited**                     |

---

## 9. Access Modifiers

| Modifier      | Same Class | Same Package | Subclass (diff pkg) | Other Package |
|---------------|:----------:|:------------:|:-------------------:|:-------------:|
| `private`     | ✅         | ❌           | ❌                  | ❌            |
| default       | ✅         | ✅           | ❌                  | ❌            |
| `protected`   | ✅         | ✅           | ✅                  | ❌            |
| `public`      | ✅         | ✅           | ✅                  | ✅            |

```java
class access {
    int i;            // default
    public int j;     // public
    private int k;    // private
    protected int p;  // protected
}

class sub extends access {
    void derived_view() {
        System.out.println("Default=" + i);     // ✅
        System.out.println("Public=" + j);      // ✅
        // System.out.println("Private=" + k);  // ❌ ERROR
        System.out.println("Protected=" + p);   // ✅
    }
}
```

> [!IMPORTANT]
> **Private** members are **never** inherited. They exist in the parent but are inaccessible to the child class.

---

## 10. Taking Input in Java

### 10.1 Three Types of Input

1. **Keyboard interactions** (BufferedReader / Scanner)
2. **Command-line arguments**
3. **Files**

### 10.2 BufferedReader

```java
import java.io.*;

class TakeInput {
    public static void main(String[] args) throws IOException {
        BufferedReader B = new BufferedReader(new InputStreamReader(System.in));
        System.out.println("Enter a string");
        String str = B.readLine();
        System.out.println("Enter a number");
        int it = Integer.parseInt(B.readLine());
        System.out.println("String: " + str + ", Integer: " + it);
    }
}
```

### 10.3 Command-Line Arguments

```java
class cmd {
    public static void main(String args[]) {
        for (String s : args)
            System.out.println(s);
    }
}
// Run: java cmd Hello World
```

---

> **Continued in Part 2** → Inheritance, Polymorphism, Abstract Classes, Interfaces, Exception Handling, Packages

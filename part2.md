# Java OOP - Comprehensive Notes (Part 2)

> **Topics Covered:** Inheritance · `super` Keyword · Method Overriding · Method Hiding · Dynamic Method Dispatch · Polymorphism (Compile-time)

---

## 11. Inheritance

### 11.1 What is Inheritance?

Inheritance allows a **child (subclass)** to acquire the properties and behaviors of a **parent (superclass)**. This promotes **code reusability**.

```java
class base {
    int x, y;
    void viewxy() { System.out.println("x=" + x + " y=" + y); }
    void baseAdd() { System.out.println("x+y=" + (x + y)); }
}

class derived extends base {
    int z;
    void viewz() { System.out.println("z=" + z); }
    void derivedsum() { System.out.println("x+y+z=" + (x + y + z)); }
}
```

The `derived` class inherits `x`, `y`, `viewxy()`, and `baseAdd()` from `base` - and adds its own `z` and methods.

### 11.2 Types of Inheritance in Java

| Type              | Description                                    | Allowed? |
|-------------------|------------------------------------------------|----------|
| **Single**        | One child, one parent                          | ✅       |
| **Multilevel**    | Chain: A → B → C → D                          | ✅       |
| **Hierarchical**  | Multiple children, one parent                  | ✅       |
| **Multiple**      | One child, multiple parents (classes)          | ❌       |
| **Hybrid**        | Combination involving multiple inheritance     | ❌ (via classes) |

> [!IMPORTANT]
> Java does **NOT** support multiple inheritance with classes to avoid the **Diamond Problem**. Use **interfaces** instead.

### 11.3 Multilevel Inheritance

Methods are inherited down the chain:

```java
class A {
    void show() { System.out.println("In A"); }
}
class B extends A { }
class C extends B { }
class D extends C {
    public static void main(String args[]) {
        D d1 = new D();
        d1.show();  // Inherited from A through B → C → D
    }
}
```

### 11.4 Access Specifiers in Inheritance

```java
class access {
    int i;            // default - accessible in same package
    public int j;     // accessible everywhere
    private int k;    // NOT inherited
    protected int p;  // accessible in subclass + same package
}

class sub extends access {
    void derived_view() {
        System.out.println("Default=" + i);     // ✅
        System.out.println("Public=" + j);      // ✅
        // System.out.println("Private=" + k);  // ❌ COMPILE ERROR
        System.out.println("Protected=" + p);   // ✅
    }
}
```

---

## 12. Inheritance and Constructors

### 12.1 Key Rules

- The subclass does **NOT** inherit the constructor of the superclass.
- But it **automatically calls** the default constructor of the superclass when an object is created.
- If you don't write `super()`, Java **inserts it implicitly** as the first line.

```java
class base {
    base() { System.out.println("Base Constructor"); }
}

class derived extends base {
    derived() {
        // super();  ← automatically inserted by Java
        System.out.println("Derived Constructor");
    }
}

// OUTPUT: Base Constructor → Derived Constructor
```

### 12.2 Calling Parameterized Parent Constructor

If the parent has **only** a parameterized constructor, the child **must** call it explicitly with `super(args)`:

```java
class base {
    int a;
    base(int a) { this.a = a; }
}

class derived extends base {
    derived() {
        super(10);  // MUST be first statement
        System.out.println("Derived Constructor");
    }
}
```

> [!WARNING]
> `super()` **must always be the first statement** in the child class constructor - to ensure the parent part of the object is initialized before the child part.

---

## 13. The `super` Keyword

Used in inheritance to refer to the **immediate parent class**:

### 13.1 Access Parent Class Variables

When child hides parent variables with same name:

```java
class base {
    int a = 10, b = 20;
}

class derived extends base {
    double a = 9, b = 8;
    int c = 30;

    void print() {
        System.out.println("a in child: " + a);        // 9.0
        System.out.println("a in base: " + super.a);    // 10
        System.out.println("b in base: " + super.b);    // 20
    }
}
```

### 13.2 Call Parent Class Methods

```java
class derived extends base {
    public void show() {
        super.show();  // Calls base class show()
        System.out.println("In derived");
    }
}
```

### 13.3 Call Parent Constructor

```java
class derived extends base {
    derived() {
        super();      // Calls base() - must be first statement
        System.out.println("In child constructor");
    }
}
```

---

## 14. Method Overriding (Runtime Polymorphism)

### 14.1 What is Overriding?

A subclass provides a **specific implementation** of a method already defined in the superclass.

### 14.2 Rules

| Rule                                              | Details                                        |
|---------------------------------------------------|------------------------------------------------|
| Same method name                                  | Must match parent exactly                      |
| Same return type                                  | Must match (or be covariant)                   |
| Same parameters                                   | Must match parent exactly                      |
| IS-A relationship                                  | Must use `extends`                             |
| Cannot be `private`, `static`, or `final`          | These methods cannot be overridden             |
| Cannot have **weaker** access modifier             | e.g., public → private is **not** allowed       |

### 14.3 Example

```java
class Shape {
    double area;
    public void calculateArea() {
        System.out.println("Base calculate");
    }
}

class Circle extends Shape {
    private double radius;
    Circle(double r) { this.radius = r; }

    public void calculateArea() {    // OVERRIDES Shape's method
        super.calculateArea();        // Can still call parent
        area = Math.PI * radius * radius;
    }
}

class Rectangle extends Shape {
    private double length, width;
    Rectangle(double l, double w) { length = l; width = w; }

    public void calculateArea() {    // OVERRIDES Shape's method
        area = length * width;
    }
}
```

---

## 15. Method Hiding (Static Methods)

### 15.1 What is Method Hiding?

When a subclass has a **static method** with the same name and parameters as a static method in the superclass.

### 15.2 Key Differences from Overriding

| Aspect          | Overriding                      | Hiding                          |
|-----------------|----------------------------------|---------------------------------|
| Applies to      | Instance methods                 | Static methods                  |
| Resolution      | **Runtime** (object type)        | **Compile-time** (reference type)|
| Keyword         | Non-static                       | `static`                        |

```java
class Animal {
    static void sound() { System.out.println("Animal sound"); }
}

class Dog extends Animal {
    static void sound() { System.out.println("Dog barks"); }
}

// Usage:
Animal animal2 = new Dog();
animal2.sound();  // OUTPUT: "Animal sound" (NOT "Dog barks"!)
                  // Because static → resolved by REFERENCE type (Animal)

Dog d1 = new Dog();
d1.sound();       // OUTPUT: "Dog barks"
```

> [!CAUTION]
> Static methods are **hidden**, not overridden. The compiler decides which method to call based on the **reference type**, not the actual object.

---

## 16. Dynamic Method Dispatch (Runtime Polymorphism)

### 16.1 What is it?

The method call is resolved at **runtime** based on the **actual object type**, not the reference type. This enables **polymorphic behavior**.

### 16.2 Upcasting

A superclass reference can point to a subclass object:

```java
Animal animal1 = new Dog();   // Upcasting
Animal animal2 = new Cat();   // Upcasting

animal1.sound();  // OUTPUT: "Dog barks"    → Dog's method
animal2.sound();  // OUTPUT: "Cat meows"    → Cat's method
```

The **compiler** does NOT know at compile-time which method will run. The **JVM** decides at **runtime**.

```java
class Animal {
    void sound() { System.out.println("Animal makes a sound"); }
}
class Dog extends Animal {
    void sound() { System.out.println("Dog barks"); }
}
class Cat extends Animal {
    void sound() { System.out.println("Cat meows"); }
}

public class dynamic {
    public static void main(String[] args) {
        Animal a1 = new Animal();
        a1.sound();              // "Animal makes a sound"
        a1 = new Dog();          // Upcasting
        a1.sound();              // "Dog barks" (runtime decision)
        Animal a2 = new Cat();
        a2.sound();              // "Cat meows" (runtime decision)
    }
}
```

---

## 17. Polymorphism - Compile-Time (Method Overloading)

### 17.1 What is Polymorphism?

**"Many forms"** - the ability of a method or operator to behave differently based on context.

| Type                  | Mechanism           | Resolved At    |
|-----------------------|---------------------|----------------|
| **Compile-time**      | Method Overloading  | Compilation    |
| **Runtime**           | Method Overriding   | Execution      |

### 17.2 Method Overloading

Two ways to overload:

**i) By changing number of arguments:**

```java
class Add {
    public int add(int a, int b) { return a + b; }
    public int add(int a, int b, int c) { return a + b + c; }
}
// add(11, 11)     → calls first
// add(11, 12, 12) → calls second
```

**ii) By changing data type:**

```java
class Add {
    public int add(int a, int b) { return a + b; }
    public double add(double a, double b) { return a - b; }
    public double add(double a, int b) { return a * b; }
}
```

> [!NOTE]
> Polymorphism depends on **declaration** (signature), not implementation. You cannot overload by changing **only** the return type.

### 17.3 Constructor Overloading

```java
class Triangle {
    int base, height;

    Triangle(int b) { base = b; }
    Triangle(int b, int h) { base = b; height = h; }

    void area() {
        System.out.println("Area: " + (0.5 * base * height));
    }
}
```

### 17.4 Operator Overloading

Java does **NOT** support user-defined operator overloading. But `+` is built-in overloaded:

```java
// Integer addition
System.out.println(10 + 20);         // 30

// String concatenation
System.out.println("Hello" + " " + "World");  // "Hello World"

// Mixed - left-to-right evaluation
System.out.println("Result: " + 5 + 10);   // "Result: 510"  (string concat)
System.out.println("Result: " + (5 + 10)); // "Result: 15"   (addition first)
```

### 17.5 Main Method Overloading

You can have multiple `main` methods, but **JVM only calls** `main(String[])`:

```java
class A {
    public static void main(String args) { System.out.println("String"); }
    public static void main() { System.out.println("No args"); }
    public static void main(String args[]) { System.out.println("String[]"); }
}
// JVM calls: main(String args[]) → "String[]"
```

### 17.6 Type Promotion in Overloading

If no exact match is found, Java **promotes** the argument to a wider type:

```
byte → short → int → long → float → double
```

```java
class Add {
    public float add(float a, float b) { return a * b; }
    public double add(double a, double b) { return a - b; }
}

Add a1 = new Add();
a1.add(11, 15);  // int → promoted to float → calls add(float, float)
```

> [!WARNING]
> **Ambiguity** occurs when multiple methods match equally:
> ```java
> public long add(int a, long b) { ... }
> public long add(long a, int b) { ... }
> a1.add(11, 11);  // ERROR - ambiguous!
> ```

---

> **Continued in Part 3** → Abstract Classes, Interfaces, Exception Handling, Packages

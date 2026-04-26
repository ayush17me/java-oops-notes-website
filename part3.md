# Java OOP - Comprehensive Notes (Part 3)

> **Topics Covered:** Abstract Classes · Interfaces · Exception Handling · Packages

---

## 18. Abstract Classes & Methods

### 18.1 What is an Abstract Method?

An abstract method is declared **without an implementation** (no body). The subclass **must override** it.

```java
public abstract void view();  // No body - just a declaration
```

### 18.2 What is an Abstract Class?

A class declared with the `abstract` keyword. It serves as a **partial blueprint**.

| Property                                    | Detail                              |
|---------------------------------------------|-------------------------------------|
| Can have abstract methods                   | ✅ (without body)                   |
| Can have concrete methods                   | ✅ (with body)                      |
| Can exist without any abstract methods      | ✅                                  |
| Can create objects                          | ❌ Cannot be instantiated           |
| Can have constructors                       | ✅ (called via subclass)            |
| Abstract method can be `static`             | ❌ (static = compile-time, abstract = runtime) |
| Abstract method can be `final`              | ❌ (final prevents overriding)      |

### 18.3 Basic Example

```java
abstract class base {
    public abstract void view();       // Abstract - no body

    public void show() {               // Concrete - has body
        System.out.println("In base");
    }
}

class derived extends base {
    public void view() {               // MUST implement
        super.show();                  // Can call concrete parent methods
        System.out.println("In derived");
    }
}

// Usage:
// base b = new base();    // ❌ ERROR - cannot instantiate
derived d = new derived(); // ✅
d.view();
d.show();
```

### 18.4 Abstract Class with Constructor

Even though you **cannot** create objects of an abstract class, it **can** have a constructor. It runs when a **subclass** object is created.

```java
abstract class base {
    int a = 50, b = 100;

    base() { System.out.println("Base default constructor"); }

    base(int a, int b) {
        this.a = a;
        this.b = b;
        System.out.println("Base parameterized: a=" + a + " b=" + b);
    }

    public abstract void view();
}

class derived extends base {
    derived() { System.out.println("Derived constructor"); }

    derived(int a, int b) {
        super(30, 40);   // Calls base parameterized constructor
        this.a = b;
        this.b = a;
    }

    public void view() {
        System.out.println("Abstract method implemented");
    }
}
```

**Output of `new derived()`:**
```
Base default constructor
Derived constructor
```

### 18.5 Abstract Class with Multilevel Inheritance

If a subclass does **not** implement an abstract method, it must itself be declared `abstract`. The **first concrete class** in the chain must implement **all** pending abstract methods.

```java
abstract class Animal {
    String name;
    Animal(String name) { this.name = name; }
    abstract void makeSound();           // Abstract
    void display() { System.out.println("Name: " + name); }  // Concrete
}

abstract class Mammal extends Animal {   // Still abstract - doesn't implement makeSound()
    Mammal(String name) { super(name); }
    void warmBlooded() { System.out.println(name + " is warm-blooded."); }
}

class Dog extends Mammal {               // First concrete class - MUST implement makeSound()
    Dog(String name) { super(name); }
    void makeSound() { System.out.println(name + " barks!"); }
}

// Usage:
Dog d = new Dog("PUPPY");
d.display();        // From Animal
d.warmBlooded();    // From Mammal
d.makeSound();      // From Dog
```

### 18.6 Adding New Abstract Methods in Intermediate Classes

```java
abstract class base {
    public abstract void view();
}

abstract class derived extends base {
    public void view() { System.out.println("view() implemented in derived"); }
    public abstract void view1();   // NEW abstract method
}

class derived1 extends derived {
    public void view1() { System.out.println("view1() implemented in derived1"); }

    public void view() {            // Can also override
        super.view();
        System.out.println("view() overridden in derived1");
    }
}
```

> [!TIP]
> An abstract class in the middle of a hierarchy can **implement some** abstract methods from the parent and **introduce new** abstract methods for its children.

---

## 19. Interfaces

### 19.1 What is an Interface?

An interface is a **reference type** that contains:
- **Abstract methods** (without body, without `abstract` keyword)
- **Constants** (`public static final` by default)

It specifies **what** a class must do, but **not how**.

### 19.2 Why Interfaces?

| Reason                   | Explanation                                              |
|--------------------------|----------------------------------------------------------|
| **Full abstraction**     | 100% abstraction (all methods abstract by default)       |
| **Multiple inheritance** | Java doesn't allow multiple class inheritance            |
| **Loose coupling**       | Depend on behavior, not implementation                   |

### 19.3 Interface Defaults

| Element       | Default Modifier              |
|---------------|-------------------------------|
| Methods       | `public abstract`             |
| Variables     | `public static final`         |
| Constructor   | ❌ Not allowed                |
| Object        | ❌ Cannot be instantiated     |

### 19.4 Basic Example

```java
interface Inter {
    final int a = 10;       // public static final by default
    void display();          // public abstract by default
    void show();
}

class First implements Inter {
    public void display() {
        System.out.println("Display implemented");
    }
    public void show() {
        System.out.println("Show implemented");
    }

    public static void main(String[] args) {
        // Inter I = new Inter();  // ❌ ERROR - cannot instantiate interface
        First f = new First();
        f.display();
        f.show();
        // a = 20;  // ❌ ERROR - final variable
        System.out.println(a);   // ✅ Access constant
    }
}
```

### 19.5 Default Methods (Java 8+)

From Java 8, interfaces can have methods **with a body** using the `default` keyword:

```java
interface Inter {
    int a = 20;   // final by default

    default void display() {
        System.out.println("In interface");
    }
}

class Second implements Inter {
    public void display() {
        Inter.super.display();   // Call interface's default method
        System.out.println("In Second");
    }
}
```

> [!NOTE]
> The `default` keyword in interfaces is **not** the same as "default access modifier". It allows method bodies inside interfaces.

**Important points about default methods:**
- `Inter.super.display()` - calls the interface's default method (not `super.display()`)
- Interface variables **cannot** be modified (`this.a = value` is not allowed - they are `final`)
- A method named like the interface (e.g., `void Inter()`) is **NOT** a constructor - it's just a regular method

### 19.6 Static Methods in Interface (Java 8+)

```java
interface inter {
    static void show() {
        System.out.println("Static method in interface");
    }
    void display(String str);
}

class third implements inter {
    public void display(String str) { System.out.println(str); }

    public static void main(String[] args) {
        inter.show();               // Call static method via interface name
        third t = new third();
        t.display("Override");
    }
}
```

### 19.7 Main Method in Interface (Java 8+)

Since `main()` is a static method, it can exist in an interface:

```java
interface Inter {
    public static void main(String[] args) {
        System.out.println("Hello from Interface main!");
    }
}
// Run: java Inter  →  "Hello from Interface main!"
```

### 19.8 Multiple Interface Implementation

A class can implement **more than one** interface - achieving multiple inheritance:

```java
interface one { void print(); }
interface two { void show(); }

class Fifth implements one, two {
    public void print() { System.out.println("Hello from one"); }
    public void show()  { System.out.println("Hi from two"); }
}
```

### 19.9 Interface Inheritance (`extends`)

One interface can **inherit** another:

```java
interface One {
    void method1();
    void method2();
}

interface Two extends One {
    void method3();   // Two now has method1, method2, method3
}

class Seventh implements Two {
    public void method1() { System.out.println("method1"); }
    public void method2() { System.out.println("method2"); }
    public void method3() { System.out.println("method3"); }
}
```

An **abstract class** can partially implement an interface:

```java
abstract class A implements Two {
    public void method1() { System.out.println("method1"); }
    public void method3() { System.out.println("method3"); }
    // method2() is NOT implemented → class must be abstract
}
```

### 19.10 The Diamond Problem

Occurs when a class inherits from two classes that share a common parent - causes **ambiguity**.

```java
// This will NOT compile in Java:
public class diamond extends B, C {   // ❌ ERROR
    // Which show() to use - B's or C's?
}
```

**Java's solution:** Multiple inheritance is only allowed through **interfaces**, not classes.

### 19.11 Tight vs Loose Coupling

**Tight Coupling** - class directly depends on another class's implementation:

```java
class Car {
    Engine e = new Engine();  // Tightly coupled - can only use Engine
    void startCar() { e.start(); }
}
```

**Loose Coupling** - use interfaces to depend on **behavior**, not implementation:

```java
interface Engine { void start(); }

class PetrolEngine implements Engine {
    public void start() { System.out.println("Petrol engine started"); }
}
class ElectricEngine implements Engine {
    public void start() { System.out.println("Electric engine started"); }
}

class Car {
    Engine e;
    Car(Engine e) { this.e = e; }   // Accepts ANY Engine
    void startCar() { e.start(); }
}

// Usage - easy to swap:
Car car1 = new Car(new PetrolEngine());
Car car2 = new Car(new ElectricEngine());
```

> [!TIP]
> Loose coupling via interfaces makes code **flexible**, **extensible**, and easy to **test**.

---

## 20. Exception Handling

### 20.1 What is an Exception?

An event that **disrupts normal flow** of the program, typically due to logical errors, resource constraints, or invalid input. An exception is an **object thrown at runtime**.

### 20.2 Error vs Exception

| Aspect        | Error                        | Exception                       |
|---------------|------------------------------|---------------------------------|
| Type          | Unchecked only               | Checked and Unchecked           |
| Recovery      | **Irrecoverable**            | **Recoverable**                 |
| Package       | `java.lang.Error`            | `java.lang.Exception`           |
| Detection     | Compile time                 | Compile and Runtime             |
| Examples      | `StackOverflowError`, `OutOfMemoryError` | `IOException`, `ArithmeticException` |

### 20.3 Three Types of Exceptions

**a) Checked Exceptions:**
- Inherit from `Throwable` (except `RuntimeException` and `Error`)
- Checked at **compile-time**
- Must be handled with `try-catch` or declared with `throws`
- Examples: `IOException`, `SQLException`, `FileNotFoundException`

**b) Unchecked Exceptions:**
- Inherit from `RuntimeException`
- Checked at **runtime** only
- Compiler does NOT enforce handling
- Examples: `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException`

**c) Errors:**
- Serious failures, **cannot be recovered**
- Should NOT be handled
- Examples: `StackOverflowError`, `OutOfMemoryError`

### 20.4 Common Exception Examples

```java
int a = 10 / 0;                           // ArithmeticException
int ar[] = {1,2,3}; ar[5] = 10;           // ArrayIndexOutOfBoundsException
String s = null; s.length();               // NullPointerException
int i = Integer.parseInt("abc");           // NumberFormatException
```

> [!NOTE]
> Java does NOT throw multiple exceptions simultaneously in a single-threaded program. When one occurs, execution stops immediately.

### 20.5 Exception Handling Keywords

| Keyword   | Purpose                                                    |
|-----------|------------------------------------------------------------|
| `try`     | Block where exception-prone code is placed                 |
| `catch`   | Block that handles the exception                           |
| `finally` | Block that **always** executes (exception or not)          |
| `throw`   | Used to **explicitly throw** an exception                  |
| `throws`  | Declares exceptions a method **might** throw               |

### 20.6 try-catch-finally

```java
try {
    int a = 10, k = 0;
    System.out.println(a / k);     // ArithmeticException
}
catch (ArithmeticException e) {
    System.out.println("Caught: " + e);
}
finally {
    System.out.println("Always executes");  // Runs regardless
}
System.out.println("Program continues...");
```

**Three cases for finally:**

| Case | Scenario                                  | finally runs? |
|------|-------------------------------------------|:------------:|
| 1    | Exception occurs and IS caught            | ✅           |
| 2    | Exception occurs and is NOT caught        | ✅           |
| 3    | No exception occurs                       | ✅           |

> [!WARNING]
> `finally` will **NOT** execute if `System.exit()` is called or a fatal JVM error occurs.

### 20.7 Multiple Catch Blocks

A single `try` can have multiple `catch` blocks for different exception types:

```java
try {
    int ar[] = {10, 20, 30};
    int br[] = {2, 0, 5};
    for (int i = 0; i <= ar.length; i++)
        System.out.println(ar[i] / br[i]);
}
catch (ArithmeticException e) {
    System.out.println("Arithmetic Exception");
}
catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Array Index Exception");
}
catch (Exception e) {           // Parent catch - MUST be last
    System.out.println("General Exception");
}
```

> [!CAUTION]
> **Order matters!** Subclass exceptions must come **before** superclass exceptions, or you get a compile error. `Exception` (parent) must always be the **last** catch block.

### 20.8 The `throw` Keyword

Used to **explicitly throw** an exception object:

```java
void c() {
    throw new ArithmeticException("Division error");
    // Any code after throw is UNREACHABLE
}
```

**Rules:**
- After `throw`, no normal statements will execute
- The exception propagates up the call stack until caught

### 20.9 The `throws` Keyword

Declares that a method **might throw** specified exceptions. Used with **checked exceptions**.

```java
import java.io.IOException;

class Nine {
    public static void readFile() throws IOException {
        throw new IOException("File not found.");
    }

    public static void main(String[] args) {
        try {
            readFile();
        } catch (IOException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

**Multiple exceptions:**

```java
void myMethod(int num) throws IOException, ClassNotFoundException {
    if (num == 1) throw new IOException("IO Error");
    else throw new ClassNotFoundException("Class not found");
}
```

### 20.10 `throw` vs `throws`

| Aspect      | `throw`                          | `throws`                          |
|-------------|----------------------------------|-----------------------------------|
| Purpose     | Actually throws an exception     | Declares possible exceptions      |
| Location    | Inside method body               | In method signature               |
| Count       | One exception at a time          | Multiple exceptions declared      |
| Followed by | Exception object                 | Exception class names             |

### 20.11 Exception Propagation

When exception occurs in a deeply nested call, it **propagates up** the call stack:

```
main() → a() → b() → c()   ← Exception occurs here
```

If `c()` doesn't handle it → passes to `b()` → passes to `a()` → passes to `main()`. If nobody catches it, the program terminates.

```java
class ExceptionPropagation {
    void c() { int data = 50 / 0; }   // Exception here
    void b() { c(); }
    void a() { b(); }

    public static void main(String args[]) {
        ExceptionPropagation obj = new ExceptionPropagation();
        try {
            obj.a();   // Exception propagates from c → b → a → main
        } catch (Exception e) {
            System.out.println("Caught in main");
        }
        System.out.println("Normal flow continues");
    }
}
```

> [!IMPORTANT]
> **Unchecked exceptions** propagate automatically. **Checked exceptions** must be declared with `throws` at each level or handled with `try-catch` - they do NOT propagate implicitly.

### 20.12 Exception Hierarchy in catch Blocks

The **order** of catch blocks matters - subclass first, superclass last:

```java
try {
    String str = null;
    str.length();
}
catch (NullPointerException e) {      // Subclass - FIRST
    System.out.println("NullPointer");
}
catch (RuntimeException e) {           // Parent - SECOND
    System.out.println("Runtime");
}
catch (Exception e) {                  // Grandparent - LAST
    System.out.println("Exception");
}
```

### 20.13 Custom (User-Defined) Exceptions

Create your own exception by extending `Exception`:

```java
class Lessattendance extends Exception {
    public Lessattendance(String str) {
        super(str);   // Pass message to parent
    }
}

class checkattendance {
    void check(int att) throws Lessattendance {
        if (att < 75)
            throw new Lessattendance("Cannot sit in final exam");
        else
            System.out.println("No problem");
    }

    public static void main(String args[]) {
        checkattendance c = new checkattendance();
        try {
            c.check(60);
        } catch (Lessattendance ex) {
            System.out.println("Exception: " + ex);
        }
        System.out.println("Rest of code...");
    }
}
```

### 20.14 Exceptions in Inheritance

**Rules for overriding methods with exceptions:**

| Parent declares         | Child can declare                    | Allowed? |
|-------------------------|--------------------------------------|----------|
| No exception            | Checked exception                    | ❌       |
| No exception            | Unchecked exception                  | ✅       |
| `ArithmeticException`   | `Exception` (broader)               | ❌       |
| `Exception`             | `ArithmeticException` (narrower)    | ✅       |
| `Exception`             | No exception                         | ✅       |

> **Rule:** A subclass overridden method can only throw the **same** or **narrower** exceptions than the parent - never broader checked exceptions.

---

## 21. Packages

### 21.1 What is a Package?

A mechanism to **encapsulate** a group of classes, sub-packages, and interfaces.

### 21.2 Why Packages?

| Reason                          | Detail                                           |
|---------------------------------|--------------------------------------------------|
| **Prevent naming conflicts**    | Two classes with same name in different packages  |
| **Organize code**               | Easier searching and usage                        |
| **Access control**              | `protected` = same package + subclasses; default = same package only |
| **Data encapsulation**          | Hide implementation details                       |

### 21.3 Creating a Package

```java
// File: mypack/Package1.java
package mypack;

public class Package1 {
    public void view1() {
        System.out.println("In Package1");
    }
}
```

### 21.4 Using a Package

```java
import mypack.*;          // Import all classes from mypack
// import mypack.Package1;  // Import specific class

class First {
    public static void main(String args[]) {
        Package1 f1 = new Package1();
        f1.view1();

        // Get package info
        Package p = f1.getClass().getPackage();
        System.out.println("Package: " + p.getName());

        // Get superclass info
        Class cls = First.class;
        System.out.println("Superclass: " + cls.getSuperclass());
    }
}
```

### 21.5 Setting CLASSPATH

```bash
# For a session:
export CLASSPATH="/path/to/package"

# For multiple packages:
export CLASSPATH="/path/mypack":"/path/mypack1"

# Or use -cp flag:
java -cp /path/to/package First
```

---

## 22. Quick Reference - Abstract Class vs Interface

| Feature                    | Abstract Class              | Interface                        |
|----------------------------|-----------------------------|----------------------------------|
| Methods                   | Abstract + Concrete          | Abstract + Default + Static (Java 8+) |
| Variables                 | Any type                     | `public static final` only       |
| Constructor               | ✅ Allowed                  | ❌ Not allowed                   |
| Multiple Inheritance      | ❌ Single only              | ✅ Multiple allowed              |
| Access Modifiers          | Any                          | `public` only (for methods)      |
| `extends` / `implements`  | `extends`                    | `implements`                     |
| Object creation           | ❌                           | ❌                               |
| When to use               | Partial implementation       | Full abstraction / contract      |

---

## 23. Four Pillars of OOP - Summary

| Pillar             | What it means                                          | Java mechanism                          |
|--------------------|--------------------------------------------------------|-----------------------------------------|
| **Encapsulation**  | Bundling data + methods; hiding internal details       | `private` fields + `public` getters/setters |
| **Abstraction**    | Showing only essential details, hiding complexity      | Abstract classes, Interfaces            |
| **Inheritance**    | Child acquires properties of parent                    | `extends`, `implements`                 |
| **Polymorphism**   | One entity, many forms                                 | Overloading (compile-time), Overriding (runtime) |

---

> **End of Notes** 

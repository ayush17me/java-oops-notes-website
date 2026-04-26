# Practice Questions & Solutions (PYQ)

> **Note:** These are solved previous year university exam questions (IT2205) covering core Object-Oriented System Design concepts. Each answer includes a reference to the relevant notes section in Parts 1–3.

---

## 1. Multiple Choice Questions

### 1.1 Interface with main method
**Question:** Let an interface `Inter` contain `public static void main(String args[])`. And the program is saved as `Inter.java`. Which is true?
a) The program will give compilation error.
b) Program will compile but will give runtime error.
c) Program will compile and run successfully.
d) The program needs a class which must implements the abstract methods to run successfully.

**Answer:** **(c) Program will compile and run successfully.**
**Explanation:** Since Java 8, interfaces can contain `static` methods with implementations. The `public static void main(String[] args)` method is perfectly valid inside an interface, and the JVM can execute it directly without any implementing class.

> *Reference: Part 3 Section 19.7 - Main Method in Interface*

### 1.2 Incomplete Interface Implementation
**Question:** Consider the following code structure:
```java
interface One {
    void method1();
    void method2();
}
interface Two extends One {
    void method3();
}
```
Let class `A` implement `Two` and implement `method1()` and `method3()`. Which is true for class `A`?
a) Must be declared as Abstract
b) Must be Abstract and Final
c) Must be abstract and static
d) Must be abstract and there should be a method 'abstract void method2()'

**Answer:** **(a) Must be declared as Abstract**
**Explanation:** Interface `Two` inherits `method1` and `method2` from `One` and adds `method3`. Class `A` implements `method1` and `method3` but misses `method2`. Since it doesn't provide bodies for all inherited abstract methods, class `A` itself must be declared `abstract`.

> *Reference: Part 3 Section 19.9 - Interface Inheritance; Part 3 Section 18.5 - Abstract if not all methods implemented*

### 1.3 Invalid Modifiers and Method Bodies
**Question:** Consider the following code:
```java
abstract class Bank {
    private abstract void withdraw(); // Line 1
    abstract void deposit();
    public void balance(); // Line 2
}
class office extends Bank { // Line 3
    void deposit(){} // Line 4
}
```
Which is true?
a) Compilation error in Line 1
b) Compilation error in Line 1 and 2
c) Compilation error in Line 3 and 4
d) Compilation error in Line 1, 2, and 3

**Answer:** **(d) Compilation error in Line 1, 2, and 3**

**Explanation:** 
- **Line 1:** An `abstract` method cannot be `private` because it must be inherited and overridden by a subclass.
- **Line 2:** A method without a body must be declared `abstract`. `balance()` lacks both a body and the `abstract` keyword.
- **Line 3:** `office` is a concrete class that does not implement all abstract methods inherited from `Bank` (`withdraw` and `balance`), so the compiler reports an error here as well.

> *Reference: Part 3 Section 18.2 - Abstract method cannot be private/final; Part 1 Section 9 - Access Modifiers*

### 1.4 Constructors and Static Methods with Same Name
**Question:** Consider the following code:
```java
public class Test {
    int a;
    Test(Test t) { System.out.print("Hi"); } // Line 1
    static void Test() { System.out.print("Hello"); } // Line 2
    Test(int a) { this.a = a; } // Line 3
    public static void main(String args[]) {
        Test();
        Test t1 = new Test(5);
        Test t2 = new Test(t1); // Line 4
    }
}
```
What will be the output?
a) Compilation error in Line 2
b) Compilation error in Line 1, 2, and 4
c) Hello
d) HelloHi

**Answer:** **(d) HelloHi** 
**Explanation:** It is completely legal (though bad practice) for a method to have the same name as the class (`static void Test()`). In `main`:
1. `Test();` calls the static method, printing `"Hello"`.
2. `Test t1 = new Test(5);` calls the `int` constructor.
3. `Test t2 = new Test(t1);` calls the object constructor, printing `"Hi"`.
There are no newlines or spaces printed, so the output concatenates to `HelloHi`.

> *Reference: Part 1 Section 6.3 - Constructor vs Method (TIP: method with same name as class is legal)*

### 1.5 Custom Unchecked Exceptions
**Question:** Given the following piece of code:
```java
class salexception extends ArithmeticException {} // Line 1
class Person {
    public void calsal() throws salexception {
        throw new salexception(); 
    } // Line 2
}
class company {
    public static void main(String args[]) {
        Person p1 = new Person();
        p1.calsal();
    }
}
```
Which statement is correct?
a) Compilation error at Line 1
b) Compile successfully but there is runtime error
c) Compile and run successfully
d) Compilation error at Line 2

**Answer:** **(b) Compile successfully but there is runtime error**
**Explanation:** `salexception` inherits from `ArithmeticException`, making it an **unchecked exception** (Runtime Exception). Therefore, `main` is not strictly required by the compiler to use a `try-catch` block. The code compiles fine. However, since the exception is thrown and never caught, the program will crash at runtime.

> *Reference: Part 3 Section 20.3 - Unchecked Exceptions inherit from RuntimeException; Part 3 Section 20.13 - Custom Exceptions*

### 1.6 Private vs Static Constructor
**Question:** What is the expected output?
```java
public class Profile {
    private Profile(int w) { // line 1
        System.out.print(w);
    }
    public static Profile() { // line 5
        System.out.print(10);
    }
    public static void main(String args[]) {
        Profile obj = new Profile(50);
    }
}
```
a) Won't compile because of line (1), constructor can't be private
b) 10 50
c) 50
d) Won't compile because of line (5), constructor can't be static

**Answer:** **(d) Won't compile because of line (5), constructor can't be static**
**Explanation:** Constructors in Java cannot be `static` because they are invoked to instantiate an object, whereas `static` means it belongs to the class itself. `private` constructors are completely valid (often used in Singleton patterns), but a `static` constructor is a syntax error.

> *Reference: Part 1 Section 6.6 - Private Constructor; Part 1 Section 6.1 - Constructor rules (no return type, invoked via new)*

### 1.7 Super() Keyword Placement
**Question:** What is the expected output?
```java
class Animal {
    Animal() {
        System.out.println("Animal");
    }
}
class Wild extends Animal {
    Wild() {
        System.out.println("Wild");
        super();
    }
}
public class Test {
    public static void main(String args[]) {
        Wild wild = new Wild();
    }
}
```
a) Animal Wild
b) Compilation Error
c) Wild Animal
d) Runtime Exception

**Answer:** **(b) Compilation Error**
**Explanation:** The call to `super()` must be the **first statement** inside a constructor. In the `Wild()` constructor, `System.out.println("Wild");` comes before `super();`, which violates this rule and causes a compilation error.

> *Reference: Part 2 Section 12.1 - super() must be first statement; Part 2 Section 13.3 - Call Parent Constructor*

### 1.8 Abstract Method in Non-Abstract Class
**Question:** What is the output?
```java
public class School {
    public abstract double numberOfStudent();
}
```
a) The keywords public and abstract cannot be used together.
b) The method numberOfStudent() in class School must have a body.
c) Class School must be defined abstract.
d) You must add a return statement in method numberOfStudent().

**Answer:** **(c) Class School must be defined abstract.**
**Explanation:** If a class contains one or more `abstract` methods, the class itself must also be declared `abstract`. Since `School` contains `public abstract double numberOfStudent();`, the class signature must be `public abstract class School`.

> *Reference: Part 3 Section 18.2 - Abstract class rules (class with abstract method must be declared abstract)*

### 1.9 Unreported Checked Exception in Constructor
**Question:** What is the output?
```java
class A {
    A() throws java.io.IOException { }
}
class B extends A {
    B() { }
    public static void main(String[] args) { }
}
```
a) Compile error
b) Run time error
c) Executes fine
d) unreported exception java.io.IOException

**Answer:** **(d) unreported exception java.io.IOException**
**Explanation:** The default constructor `B()` implicitly makes a call to `super()`. Since `A()` throws `IOException` (a checked exception), `B()` must also declare `throws IOException`. You cannot wrap `super()` in a `try-catch` block because `super()` must be the first statement. Therefore, the compiler complains about an unreported exception.

> *Reference: Part 2 Section 12.1 - Implicit super() call; Part 3 Section 20.9 - throws keyword for checked exceptions*

### 1.10 Interface Implementation Output (2025)
**Question i):** What will be the result of the following code snippet?
```java
interface MyInterface {
    void myMethod();
}
public class MyClass implements MyInterface {
    public void myMethod() {
        System.out.println("Implementation");
    }
    public static void main(String[] args) {
        MyInterface obj = new MyClass();
        obj.myMethod();
    }
}
```
A) Compilation Error
B) Runtime Error
C) Implementation
D) Class not found exception

**Answer:** **(C) Implementation**
**Explanation:** `MyClass` correctly implements the `myMethod()` from `MyInterface`. In `main`, an object of `MyClass` is created and assigned to an interface reference `obj`. When `obj.myMethod()` is called, dynamic method dispatch invokes the overridden method in `MyClass`, printing "Implementation".

> *Reference: Part 3 Section 19.4 - Basic Interface Implementation; Part 2 Section 16 - Dynamic Method Dispatch*

### 1.11 Method Resolution with Class and Interface (2025)
**Question ii):** What will be the result of the following code snippet?
```java
interface A {
    public void method();
}
class One {
    public void method() {
        System.out.println("Class One method");
    }
}
class Two extends One implements A {
    public void method() {
        System.out.println("Class Two method");
    }
}
public class Test extends Two {
    public static void main(String[] args) {
        A a = new Two();
        a.method();
    }
}
```
A) Diamond Problem
B) Method not found exception
C) Class One method
D) Class Two method

**Answer:** **(D) Class Two method**
**Explanation:** `a` is a reference of type interface `A`, but it points to an object of type `Two`. At runtime, due to dynamic method dispatch, the JVM calls the overridden `method()` in class `Two`.

> *Reference: Part 2 Section 16.1 - Runtime resolution based on actual object type; Part 3 Section 19.8 - Multiple Interface Implementation*

### 1.12 Exception Catch Order (2025)
**Question iii):** What will be the result of the following code snippet?
```java
import java.io.*;
public class TestFile {
    public static void main(String[] args) {
        try {
            File f = new File("a.txt");
        } catch (Exception e) {
            System.out.println("Exception caught");
        } catch (IOException io) {
            System.out.println("IOException");
        }
    }
}
```
A) Compilation error
B) File not found exception
C) Exception caught
D) IOException

**Answer:** **(A) Compilation error**
**Explanation:** `IOException` is a subclass of `Exception`. In Java, catch blocks must be ordered from most specific to most general. Catching `Exception` before `IOException` makes the `IOException` block unreachable, resulting in a compilation error. (Additionally, `new File()` does not actually throw an `IOException` during initialization).

> *Reference: Part 3 Section 20.12 - Exception Hierarchy in catch blocks (subclass first, superclass last)*

### 1.13 this() in Static Context (2025)
**Question iv):** The following code will face compilation error. Locate it.
```java
public class Test {
    Test() {}       // line 1
    static void Test() { // line 2
        this();
    }
    public static void main(String[] args) { // line 3
        Test();       // line 4
    }
}
```
A) Line1 and Line 3
B) Line 1 and Line 4
C) Line 2 and Line 3
D) Line 2 and Line 4

**Answer:** **(D) Line 2 and Line 4**

**Explanation:** The primary error is inside the static method `Test()` at line 2. The `this` keyword refers to the current object instance, but static methods belong to the class context, not instances. Therefore, `this()` cannot be used inside a static context. Line 4 (`Test();`) calls this flawed static method, which the exam paper likely considers as a related error point.
*Note: Line 4 is syntactically valid (it calls the static method `Test()`), but the exam-intended answer pairs it with Line 2.*

> *Reference: Part 1 Section 5.3 - Static Methods (cannot use this); Part 1 Section 7.3 - Constructor Chaining with this()*

### 1.14 Constructor Chaining Output (2025)
**Question v):** Find the correct output.
```java
class Base {
    public Base() {
        System.out.print("Base");
    }
}
public class Derived extends Base {
    public Derived() {
        this("Must");
        System.out.print("Derived");
    }
    public Derived(String s) {
        System.out.print(s);
    }
    public static void main(String[] args) {
        new Derived();
    }
}
```
A) MustDerived
B) BaseMustDerived
C) Compilation Error
D) MustDerivedBase

**Answer:** **(B) BaseMustDerived** // Note: The question paper has a typo `BaseMus:Derived`
**Explanation:** When `new Derived()` is called:
1. It invokes the no-arg constructor `Derived()`, which immediately calls `this("Must")` (the parameterized constructor).
2. The parameterized constructor `Derived(String s)` implicitly calls `super()` as its first statement.
3. `super()` executes the `Base()` constructor, printing `"Base"`.
4. Control returns to `Derived(String s)`, which prints `"Must"`.
5. Control returns to `Derived()`, which prints `"Derived"`.
Final output: `BaseMustDerived`.

> *Reference: Part 1 Section 7.3 - this() Constructor Chaining; Part 2 Section 12.1 - Implicit super() call*


---

## 2. Theoretical Concepts

### 2.1 Abstract Class vs Interface
**Question:** Mention the differences between abstract class and interface.

**Answer:**
| Feature | Abstract Class | Interface |
|---------|---------------|-----------|
| **Methods** | Can have both abstract and concrete methods. | Methods are implicitly `public abstract` (prior to Java 8). Can have `default` and `static` methods (Java 8+). |
| **Variables** | Can have instance variables, final, non-final, static, non-static. | Variables are strictly `public static final` (constants). |
| **Inheritance**| A class can `extend` only ONE abstract class. | A class can `implement` MULTIPLE interfaces. |
| **Constructors**| Can have constructors. | Cannot have constructors. |
| **Access Mod.** | Methods can be public, protected, private. | Methods are implicitly public. |

> *Reference: Part 3 Section 22 - Quick Reference: Abstract Class vs Interface*

### 2.2 Multiple Inheritance in Java
**Question:** Why multiple inheritance in Java is not supported for class only?

**Answer:** Java does not support multiple inheritance through classes to avoid the **Diamond Problem** (Ambiguity). If a class inherits from two parent classes that both have a method with the same signature but different implementations, the compiler wouldn't know which method to invoke. Interfaces avoid this because they do not carry state, and multiple implementations do not conflict in the same way.

> *Reference: Part 2 Section 11.2 - Types of Inheritance (Multiple ❌); Part 3 Section 19.10 - The Diamond Problem*

### 2.3 Default and Static Methods in Interface
**Question:** How 'default' and static methods are handled in interface? Write a code snippet.

**Answer:** Java 8 introduced `default` and `static` methods in interfaces to add functionality without breaking existing code.
*   **`default` methods:** Have a body and can be overridden by implementing classes.
*   **`static` methods:** Have a body. They belong to the interface itself and cannot be overridden by implementing classes. They are called using `InterfaceName.methodName()`.

```java
interface MyInterface {
    default void display() {
        System.out.println("Default method in interface");
    }
    static void printMessage() {
        System.out.println("Static method in interface");
    }
}

class MyClass implements MyInterface { }

public class Main {
    public static void main(String[] args) {
        MyClass obj = new MyClass();
        obj.display(); // Calling default method
        MyInterface.printMessage(); // Calling static method via interface name
    }
}
```

> *Reference: Part 3 Section 19.5 - Default Methods (Java 8+); Part 3 Section 19.6 - Static Methods in Interface*

### 2.4 Ambiguity in Class and Interface
**Question:** Justify whether a program will face ambiguity in multiple inheritance using one class and one interface but both class and interface having same method.

**Answer:** **No, there is no ambiguity.** Java resolves this using the rule: **"Classes win over interfaces."** 
If a subclass inherits a concrete method from a superclass and a `default` method with the exact same signature from an interface, the superclass's method implementation is always chosen by the compiler. The interface's default method is simply ignored.

> *Reference: Part 3 Section 19.5 - Default Methods; Part 2 Section 14.3 - Method Overriding rules*

### 2.5 Abstract Method Example
**Question:** Explain abstract method using java code snippet.

**Answer:** An abstract method is a method that is declared without an implementation (without braces, and followed by a semicolon). It can only be used inside an abstract class or an interface. The subclass inheriting it *must* provide the implementation.
```java
abstract class Animal {
    abstract void makeSound(); // Abstract method (no body)
}
class Dog extends Animal {
    void makeSound() {
        System.out.println("Bark"); // Implementation provided
    }
}
```

> *Reference: Part 3 Section 18.1 - What is an Abstract Method; Part 3 Section 18.3 - Basic Example*

### 2.6 Dynamic Method Dispatch in Abstract Classes
**Question:** How does dynamic method dispatch act in abstract class?

**Answer:** Dynamic method dispatch is the mechanism by which a call to an overridden method is resolved at runtime. With abstract classes, you cannot instantiate the abstract class itself, but you can create a **reference variable** of the abstract class type. This reference can point to an object of any concrete subclass. When an abstract method is called via this reference, the JVM dynamically determines which subclass's implementation to execute based on the actual object being referred to at runtime.

> *Reference: Part 2 Section 16.1 - Dynamic Method Dispatch; Part 3 Section 18.2 - Abstract Class cannot be instantiated*

### 2.7 Overriding Static Methods
**Question:** Why does Java prevent overriding of static method?

**Answer:** Static methods belong to the **class**, not to any specific instance (object). Method overriding relies on dynamic binding (runtime polymorphism) where the JVM looks at the actual object type to determine which method to call. Since static methods are resolved at **compile-time** based on the reference type (static binding), they cannot be overridden. If a subclass defines a static method with the same signature, it simply **hides** the superclass method.

> *Reference: Part 2 Section 15 - Method Hiding (Static Methods); Part 2 Section 15.2 - Key Differences from Overriding*

### 2.8 Abstract Class with Constructor
**Question:** Explain with a Java program where abstract class supports constructor declaration.

**Answer:** Abstract classes can have constructors. Even though you cannot directly instantiate an abstract class using `new`, its constructor is called when a concrete subclass is instantiated (via `super()`). This is used to initialize the fields declared in the abstract class.
```java
abstract class Shape {
    String color;
    // Constructor of abstract class
    Shape(String color) {
        this.color = color;
        System.out.println("Shape constructor called");
    }
}
class Circle extends Shape {
    double radius;
    Circle(String color, double radius) {
        super(color); // Invokes the abstract class constructor
        this.radius = radius;
    }
}
```

> *Reference: Part 3 Section 18.4 - Abstract Class with Constructor*

### 2.9 JVM Architecture (2025)
**Question 2:** Draw the architecture of JVM and describe the main components. "JVM is not platform independent" - discuss the statement.

**Answer:**
**JVM Architecture Components:**
1. **Classloader Subsystem:** Responsible for Loading, Linking (Verification, Preparation, Resolution), and Initialization of compiled `.class` files.
2. **Runtime Data Areas:** Includes the Method Area (stores class structure), Heap (stores objects), Stack (stores frames and local variables), PC Register (tracks instruction execution), and Native Method Stacks.
3. **Execution Engine:** Contains the Interpreter (reads bytecode line by line), JIT Compiler (optimizes and compiles "hot" code to native machine code for faster execution), and Garbage Collector.
4. **JNI & Native Method Libraries:** Interfaces with platform-specific native libraries (C/C++).

**"JVM is not platform independent"**
Java *programs* are platform-independent because they are compiled into bytecode (.class files) which can run anywhere. However, the **JVM itself is platform-dependent**. A JVM translates the platform-independent bytecode into machine-specific instructions. Because Windows, macOS, and Linux have different OS architectures and instruction sets, you must install a specific version of the JVM designed specifically for that OS.

> *Reference: Part 1 Section 3 - Memory Management (Heap); Part 1 Section 5.1 - Static stored in Method Area*

### 2.10 Static Block in Java (2025)
**Question 5(i):** What is static block (not static method) in Java?

**Answer:** A static block is a block of code enclosed in `{}` preceded by the `static` keyword. It is used to initialize static variables or perform operations that only need to happen once per class. The JVM executes static blocks automatically when the class is loaded into memory, before the `main` method or any constructors are called.

> *Reference: Part 1 Section 5.5 - Static Block*

### 2.11 Short Notes: Exception Propagation, Diamond Problem, JIT (2025)
**Question 7:** Write short notes on Exception Propagation, Diamond Problem, Just in Time (JIT) compiler.

**Answer:**
*   **Exception Propagation:** When an exception occurs in a method, it is thrown to the method that invoked it. If not caught there, it propagates **up** the call stack until it is caught or reaches the JVM (crashing the program). Unchecked exceptions propagate automatically, while checked exceptions must be explicitly propagated using the `throws` keyword.
*   **Diamond Problem:** An ambiguity in multiple inheritance when a class inherits from two parent classes that share a common ancestor or method signature. Java prevents this in classes by restricting to single inheritance, but handles it in interfaces by forcing the implementing class to explicitly override the conflicting default methods.
*   **JIT Compiler:** Part of the JVM Execution Engine. It improves performance by compiling "hot" (frequently executed) sections of bytecode into native machine code at runtime, avoiding the performance overhead of interpreting the same bytecode repeatedly.

> *Reference: Part 3 Section 20.11 - Exception Propagation; Part 3 Section 19.10 - Diamond Problem; Part 1 Section 5 - Static/JVM concepts*


---

## 3. Packages and Binding

### 3.1 Utilities of Packages
**Question:** What are the utilities of using packages in Java?

**Answer:**
1.  **Namespace Management:** Prevents naming conflicts. Two classes named `Date` can exist if they are in different packages (e.g., `java.util.Date` and `java.sql.Date`).
2.  **Access Protection:** Packages provide visibility control via the `default` (package-private) and `protected` access modifiers.
3.  **Organization:** Logically groups related classes and interfaces, making large codebases easier to maintain and distribute.

> *Reference: Part 3 Section 21.2 - Why Packages*

### 3.2 Package Programming Example
**Question:** Write a user defined package program to compute the grades of engineering student. Here class StudentDetails in package 'EXAM' contains name and address of a student. Class EnggStudent in the same package is inherited from StudentDetails and provides department and marks of five subjects. It computes the average and prepares grades. Class Display imports the package and displays the name, address, department, and grade of the student.

**Answer:**
```java
// File 1: StudentDetails.java
package EXAM;
public class StudentDetails {
    protected String name;
    protected String address;
    public StudentDetails(String name, String address) {
        this.name = name;
        this.address = address;
    }
}

// File 2: EnggStudent.java
package EXAM;
public class EnggStudent extends StudentDetails {
    private String department;
    private int[] marks = new int[5];
    private double average;
    private String grade;

    public EnggStudent(String name, String address, String dept, int[] marks) {
        super(name, address);
        this.department = dept;
        this.marks = marks;
        computeGrade();
    }

    private void computeGrade() {
        int total = 0;
        for (int m : marks) total += m;
        average = total / 5.0;
        if (average >= 90) grade = "O";
        else if (average >= 80) grade = "E";
        else if (average >= 70) grade = "A";
        else grade = "B";
    }

    public String getDept() { return department; }
    public String getGrade() { return grade; }
}

// File 3: Display.java
import EXAM.EnggStudent;
public class Display {
    public static void main(String[] args) {
        int[] marks = {85, 90, 88, 92, 80};
        EnggStudent student = new EnggStudent("Alice", "123 Street", "IT", marks);
        
        System.out.println("Department: " + student.getDept());
        System.out.println("Grade: " + student.getGrade());
    }
}
```

> *Reference: Part 3 Section 21.3 - Creating a Package; Part 3 Section 21.4 - Using a Package*

### 3.3 Static vs Dynamic Binding
**Question:** Explain static binding and dynamic binding in Java.

**Answer:**
*   **Static Binding (Early Binding):** The binding of a method call to its implementation happens at **compile-time**. This occurs for `private`, `static`, and `final` methods, as well as overloaded methods. The compiler determines which method to call based on the reference type.
*   **Dynamic Binding (Late Binding):** The binding happens at **run-time**. This applies to overridden methods. The JVM determines which method to call based on the actual object instance created in memory, not the reference variable type. This is the foundation of runtime polymorphism (Dynamic Method Dispatch).

> *Reference: Part 2 Section 15 - Method Hiding (Static Binding); Part 2 Section 16 - Dynamic Method Dispatch (Dynamic Binding)*


---

## 4. Exceptions

### 4.1 Types of Exceptions
**Question:** What are the major types of exceptions? Discuss each with examples.

**Answer:**
1.  **Checked Exceptions:** Exceptions checked by the compiler at compile-time. The programmer *must* handle them (using `try-catch` or `throws`). 
    *   *Example:* `IOException`, `SQLException`.
2.  **Unchecked Exceptions:** Exceptions that occur at runtime. The compiler does not force you to handle them. They usually result from logical errors.
    *   *Example:* `ArithmeticException` (divide by zero), `NullPointerException`, `ArrayIndexOutOfBoundsException`.
3.  **Errors:** Severe problems that applications shouldn't try to catch (e.g., hardware failure, memory leaks).
    *   *Example:* `OutOfMemoryError`, `StackOverflowError`.

> *Reference: Part 3 Section 20.3 - Three Types of Exceptions*

### 4.2 Divisibility Program with Custom Exception
**Question:** Write a java program to check divisibility of two sets of numbers. The first set contains the set of dividends and second set contains set of divisors. Display which of the numbers in set2 are the factors of the numbers in set1. Take a user defined exception if the dividend is '0'. Use proper exception handling mechanism to handle possible exceptions.

**Answer:**
```java
class ZeroDividendException extends Exception {
    public ZeroDividendException(String msg) {
        super(msg);
    }
}

public class DivisibilityCheck {
    public static void main(String[] args) {
        int[] set1 = {10, 0, 15}; // Dividends
        int[] set2 = {2, 3, 5};   // Divisors

        for (int dividend : set1) {
            for (int divisor : set2) {
                try {
                    if (dividend == 0) {
                        throw new ZeroDividendException("Dividend cannot be zero!");
                    }
                    if (dividend % divisor == 0) {
                        System.out.println(divisor + " is a factor of " + dividend);
                    }
                } catch (ZeroDividendException e) {
                    System.out.println("Custom Exception: " + e.getMessage());
                    break; // Skip inner loop for this dividend
                } catch (ArithmeticException e) {
                    System.out.println("Arithmetic Exception: Divisor is zero.");
                }
            }
        }
    }
}
```

> *Reference: Part 3 Section 20.13 - Custom (User-Defined) Exceptions; Part 3 Section 20.6 - try-catch-finally*

### 4.3 Exception Propagation
**Question:** What is exception propagation? Write a code snippet to explain.

**Answer:**
Exception propagation is the process where an exception is passed up the method call stack. If a method does not catch an exception, it is forwarded to the calling method. This continues until it is caught or reaches the `main` method. Unchecked exceptions propagate automatically, whereas checked exceptions must be explicitly declared with the `throws` keyword to propagate.
```java
public class PropagationDemo {
    void method3() {
        int result = 10 / 0; // Throws ArithmeticException
    }
    void method2() {
        method3(); // Exception propagates up to method2
    }
    void method1() {
        try {
            method2(); // Exception propagates up and is caught here
        } catch (ArithmeticException e) {
            System.out.println("Exception caught in method1!");
        }
    }
    public static void main(String[] args) {
        new PropagationDemo().method1();
    }
}
```

> *Reference: Part 3 Section 20.11 - Exception Propagation*

### 4.4 Custom Exception (Voting Eligibility)
**Question:** Create a user defined exception 'Eligible', which checks the age of a person and decide the eligibility to cast the vote. Write a Java program for it.

**Answer:**
```java
class Eligible extends Exception {
    public Eligible(String message) {
        super(message);
    }
}

public class VotingSystem {
    static void checkEligibility(int age) throws Eligible {
        if (age < 18) {
            throw new Eligible("Not eligible to vote. Minimum age is 18.");
        } else {
            System.out.println("Eligible to cast vote!");
        }
    }

    public static void main(String[] args) {
        try {
            checkEligibility(16);
        } catch (Eligible e) {
            System.out.println("Exception: " + e.getMessage());
        }
    }
}
```

> *Reference: Part 3 Section 20.13 - Custom (User-Defined) Exceptions; Part 3 Section 20.8 - The throw Keyword*

### 4.5 Importance of Finally Block
**Question:** What is the importance of finally block in exception handling in Java?

**Answer:** The `finally` block is used to execute crucial code such as closing connections, closing files, or releasing resources. The key importance of the `finally` block is that it **always executes**, regardless of whether an exception is thrown in the `try` block or caught in the `catch` block. It guarantees that resource cleanup happens, preventing resource leaks.

> *Reference: Part 3 Section 20.6 - try-catch-finally (Three cases for finally)*

### 4.6 Array Division with Exception Handling (2025)
**Question 4(i):** You have two arrays A and B. We need to construct another array C, where C[i] = A[i] / B[i]. Write a Java Program with proper exception handling techniques.

**Answer:**
```java
public class ArrayDivision {
    public static void main(String[] args) {
        int[] A = {10, 20, 30, 40};
        int[] B = {2, 0, 5};
        int length = Math.max(A.length, B.length);
        int[] C = new int[length];
        
        for (int i = 0; i < length; i++) {
            try {
                C[i] = A[i] / B[i];
                System.out.println("C[" + i + "] = " + C[i]);
            } catch (ArithmeticException e) {
                System.out.println("Error at index " + i + ": Division by zero!");
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("Error at index " + i + ": Array bounds exceeded!");
            }
        }
    }
}
```

> *Reference: Part 3 Section 20.7 - Multiple Catch Blocks; Part 3 Section 20.4 - Common Exception Examples*

### 4.7 Checked vs Unchecked Exceptions (2025)
**Question 4(ii):** What is checked and unchecked exception? Write Java code to show the handling of checked and unchecked exceptions using 'throw' keyword.

**Answer:**
*   **Checked Exceptions:** Checked by the compiler at compile-time (e.g., `IOException`). Must be explicitly handled using `try-catch` or declared using `throws`.
*   **Unchecked Exceptions:** Inherit from `RuntimeException`. Not checked at compile-time (e.g., `ArithmeticException`, `NullPointerException`).
```java
public class ExceptionDemo {
    // Checked exception requires 'throws' declaration
    static void checkAge(int age) throws Exception {
        if (age < 18) {
            throw new Exception("Age must be 18+"); // Throwing checked
        }
    }

    static void divide(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("Cannot divide by zero"); // Throwing unchecked
        }
    }

    public static void main(String[] args) {
        try { 
            checkAge(15); 
        } catch (Exception e) { 
            System.out.println("Checked caught: " + e.getMessage()); 
        }
        
        try { 
            divide(10, 0); 
        } catch (ArithmeticException e) { 
            System.out.println("Unchecked caught: " + e.getMessage()); 
        }
    }
}
```

> *Reference: Part 3 Section 20.3 - Checked vs Unchecked; Part 3 Section 20.10 - throw vs throws*

### 4.8 User-Defined Exception for M.Tech Admission (2025)
**Question 5(iii):** If a student has passed in final sem exam of 4th year and has a valid GATE score then s/he is eligible to get admitted in M.Tech. Write a Java program with user defined exception, where except the previous conditions for all other cases exception will be thrown.

**Answer:**
```java
class AdmissionException extends Exception {
    public AdmissionException(String message) {
        super(message);
    }
}

public class AdmissionSystem {
    static void checkEligibility(boolean passed4thYear, boolean validGateScore) throws AdmissionException {
        if (passed4thYear && validGateScore) {
            System.out.println("Eligible for M.Tech Admission.");
        } else {
            throw new AdmissionException("Not Eligible: Must pass 4th year and have a valid GATE score.");
        }
    }

    public static void main(String[] args) {
        try {
            checkEligibility(true, false); // Fails condition
        } catch (AdmissionException e) {
            System.out.println("Exception: " + e.getMessage());
        }
    }
}
```

> *Reference: Part 3 Section 20.13 - Custom (User-Defined) Exceptions*


---

## 5. Final, Abstract, and Programs

### 5.1 Abstract Class and Downcasting Program
**Question:** Create an abstract class 'A' with an abstract method. Derive a class 'B' and add another method. Create a static method that takes a reference to 'A', downcasts it to the derived class, and calls the method. In main(), demonstrate that it works.

**Answer:**
```java
abstract class A {
    abstract void show();
}

class B extends A {
    void show() {
        System.out.println("Abstract method implemented in B");
    }
    void display() {
        System.out.println("Specific method of class B");
    }

    static void invokeMethod(A ref) {
        // Downcasting from A to B
        if (ref instanceof B) {
            B bObj = (B) ref;
            bObj.display(); // Calling B's specific method
        }
    }

    public static void main(String[] args) {
        A obj = new B(); // Upcasting
        obj.show();
        invokeMethod(obj);
    }
}
```

> *Reference: Part 3 Section 18.3 - Abstract Class Example; Part 2 Section 16.2 - Upcasting*

### 5.2 Super Keyword and Inheritance Program
**Question:** Class Circle assign value of radius using constructor and compute area using method. Inherit the class Circle to Cylinder and assign value of height using constructor but take the value of radius using super keyword. Compute volume of cylinder using proper method. Extends this class to class Cone and find the volume of cone using a method that uses the volume calculation method of Cylinder.

**Answer:**
```java
class Circle {
    double radius;
    Circle(double radius) {
        this.radius = radius;
    }
    double computeArea() {
        return Math.PI * radius * radius;
    }
}

class Cylinder extends Circle {
    double height;
    Cylinder(double radius, double height) {
        super(radius); // Using super to assign radius
        this.height = height;
    }
    double computeVolume() {
        return computeArea() * height;
    }
}

class Cone extends Cylinder {
    Cone(double radius, double height) {
        super(radius, height);
    }
    double computeConeVolume() {
        // Cone volume is 1/3 of Cylinder volume
        return super.computeVolume() / 3.0;
    }
}

public class Main {
    public static void main(String[] args) {
        Cone c = new Cone(5.0, 10.0);
        System.out.println("Volume of Cone: " + c.computeConeVolume());
    }
}
```

> *Reference: Part 2 Section 11.3 - Multilevel Inheritance; Part 2 Section 13 - super Keyword*

### 5.3 Final and Abstract Constraint
**Question:** Why final and abstract cannot be used at a time?

**Answer:** They have contradictory purposes.
*   The `abstract` keyword forces a class to be inherited and its methods to be overridden by subclasses to provide an implementation.
*   The `final` keyword explicitly *prevents* a class from being inherited and prevents methods from being overridden.
Because you cannot simultaneously force overriding and prohibit overriding, Java compilers will throw an error if you combine them.

> *Reference: Part 1 Section 8.4 - final method/class; Part 3 Section 18.2 - Abstract method cannot be final*

### 5.4 Volume of Cone using Interface and Class (Multiple Inheritance)
**Question:** Volume of a Cone is 1/3 * volume of Cylinder and Volume of Cylinder is (area of circle) * height. Write a Java program for calculating the volume of a cone using the concept of multiple inheritance using one class and one interface.

**Answer:**
```java
class CircleArea {
    double radius;
    CircleArea(double radius) { this.radius = radius; }
    double getArea() { return Math.PI * radius * radius; }
}

interface CylinderVolume {
    // Interface providing a default method to compute cylinder volume
    default double getCylVolume(double area, double height) {
        return area * height;
    }
}

// Cone inherits from Class (CircleArea) and implements Interface (CylinderVolume)
class Cone extends CircleArea implements CylinderVolume {
    double height;
    Cone(double radius, double height) {
        super(radius);
        this.height = height;
    }
    double getConeVolume() {
        double area = getArea();
        double cylVol = getCylVolume(area, height);
        return cylVol / 3.0;
    }
}
```

> *Reference: Part 3 Section 19.8 - Multiple Interface Implementation; Part 3 Section 19.5 - Default Methods*

### 5.5 Constructor Overloading (2025)
**Question 5(ii):** Write a Java program to show constructor overloading.

**Answer:**
Constructor overloading is defining multiple constructors in the same class with different parameter lists. The compiler selects the correct constructor based on the arguments passed during object creation.
```java
class Student {
    String name;
    int age;

    // No-arg constructor
    Student() {
        name = "Unknown";
        age = 0;
    }

    // Parameterized constructor (1 param)
    Student(String name) {
        this.name = name;
        age = 0;
    }

    // Parameterized constructor (2 params)
    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void display() {
        System.out.println("Name: " + name + ", Age: " + age);
    }

    public static void main(String[] args) {
        Student s1 = new Student();              // Calls no-arg
        Student s2 = new Student("Alice");       // Calls 1-param
        Student s3 = new Student("Bob", 21);     // Calls 2-param
        s1.display(); // Name: Unknown, Age: 0
        s2.display(); // Name: Alice, Age: 0
        s3.display(); // Name: Bob, Age: 21
    }
}
```

> *Reference: Part 2 Section 17.3 - Constructor Overloading*


---

## 6. UML Diagrams

### 6.1 Class Diagram (Banking System)
**Question:** A Customer must contact to a branch of a bank for a loan. Bank has name and code. Branch is inherited from it and has some of its own attributes and methods. Branch can create account, remove account, give loan etc. For getting loan, customer must have an account, which may be savings or current. Account must have account number, balance and can credit, debit and display balance. Different rates of interest are in savings and current account. Loan has loan number, type of loan and amount and has functions like pay EMI, prepayment, check status. Draw a class diagram for the above system denoting attributes and methods as public, private and protected as required.

**Answer:**
> **Note:** Below is a UML Class Diagram showing the relationships.

```
+------------------------------+
|           Bank               |
+------------------------------+
| - name : String              |
| - code : String              |
+----------+-------------------+
           | Inherits
+----------+-------------------+
|          Branch              |
+------------------------------+
| - branchId : String          |
+------------------------------+
| + createAccount()            |
| + removeAccount()            |
| + giveLoan()                 |
+------+-----------+-----------+
       | Manages   | Provides
       v           v
+--------------+  +------------------+
|   Account    |  |      Loan        |
| <<abstract>> |  +------------------+
+--------------+  | - loanNumber     |
| # accountNo  |  | - typeOfLoan     |
| # balance    |  | - amount         |
+--------------+  +------------------+
| + credit()   |  | + payEMI()       |
| + debit()    |  | + prepayment()   |
| + display()  |  | + checkStatus()  |
+--+-------+---+  +--------+---------+
   |       |               | Takes
   v       v               v
+--------+ +--------+  +-----------+
|Savings | |Current |  | Customer  |
|Account | |Account |  +-----------+
+--------+ +--------+  | - name    |
|-intRate| |-intRate|  | - contact |
+--------+ +--------+  +-----------+
|+calc() | |+calc() |  |+reqLoan() |
+--------+ +--------+  +-----------+

Relationships:
  Bank     <|---- Branch          (Inheritance)
  Customer  1 ----  * Account     (Owns)
  Customer  1 ----  * Loan        (Takes)
  Branch    1 ----  * Account     (Manages)
  Branch    1 ----  * Loan        (Provides)
  Account  <|---- SavingsAccount  (Inheritance)
  Account  <|---- CurrentAccount  (Inheritance)
```

### 6.2 Sequence Diagram (Online Examination System)
**Question:** In an online examination system examiner prepares and upload test papers. Examiner also schedules the time by sending information to admin. Admin sends invitations to the students by informing the due schedule. Examiner has the provision to modify and resubmit the question paper before the scheduled time. Student gives responses to the question paper and an acknowledgement is returned to the student upon submission. Examiner can check the responses and submit results to admin. Admin prepares the grade and students can see the grades. Draw UML sequence diagram for it.

**Answer:**
```
  Examiner              Admin               Student
     |                    |                    |
     | Prepare Test       |                    |
     | Papers             |                    |
     |------------|       |                    |
     |            |       |                    |
     |<-----------+       |                    |
     | Upload Test        |                    |
     | Papers             |                    |
     |------------|       |                    |
     |            |       |                    |
     |<-----------+       |                    |
     |                    |                    |
     | Schedule time ---->|                    |
     |  (Send Info)       |                    |
     |                    | Send Invitation -->|
     |                    |  & Due Schedule    |
     |                    |                    |
     | [opt: Modify Paper]                     |
     | | Modify Question  |                    |
     | | Paper            |                    |
     | | Resubmit Paper   |                    |
     | | (Before Schedule)|                    |
     | [end]                                   |
     |                    |                    |
     |                    |         Write Exam |
     |                    |              |-----|
     |                    |              |     |
     |                    |              +---->|
     |                    |                    |
     |                    |<-- Submit Responses|
     |                    |                    |
     |                    | Return - - - - --->|
     |                    | Acknowledgement    |
     |                    |                    |
     |<-- Forward --------|                    |
     |    Responses       |                    |
     |                    |                    |
     | Check Responses    |                    |
     |------------|       |                    |
     |            |       |                    |
     |<-----------+       |                    |
     |                    |                    |
     | Submit Results --->|                    |
     |                    |                    |
     |                    | Prepare Grades     |
     |                    |----------|         |
     |                    |          |         |
     |                    |<---------+         |
     |                    |                    |
     |                    | View Grades - - -->|
     |                    |                    |

  ----> Synchronous message
  - - > Return/Async message
```

### 6.3 Sequence Diagram (Hospital Management System)
**Question:** In a Hospital Management system for outdoor consultation a patient needs to take appointment from a receptionist. Receptionist on consultation and availability of Doctor gives an appointment upon payment. Patient approaches to doctor's cabin. Nurse associated with the Doctor checks the appointment and records several health parameters of the patients and sends those to the Doctor. Patient consults with the doctor. Nurse assists. Doctor treats the patient. Draw UML sequence diagram for it.

**Answer:**
```
  Patient          Receptionist          Nurse             Doctor
     |                  |                  |                  |
     | Request -------->|                  |                  |
     | Appointment      |                  |                  |
     |                  | Check Doctor     |                  |
     |                  | Availability     |                  |
     |                  |------|           |                  |
     |                  |      |           |                  |
     |                  |<-----+           |                  |
     |                  |                  |                  |
     |<-- Ask for - - - |                  |                  |
     |    Payment       |                  |                  |
     |                  |                  |                  |
     | Make Payment --->|                  |                  |
     |                  |                  |                  |
     |<-- Give ---------|                  |                  |
     |    Appointment   |                  |                  |
     |                  |                  |                  |
     | Approach Cabin ------------------- >|                  |
     |                  |                  |                  |
     |                  |                  | Check Appt.      |
     |                  |                  |------|           |
     |                  |                  |      |           |
     |                  |                  |<-----+           |
     |                  |                  |                  |
     |                  |                  | Record Health    |
     |                  |                  | Parameters       |
     |                  |                  |------|           |
     |                  |                  |      |           |
     |                  |                  |<-----+           |
     |                  |                  |                  |
     |                  |                  | Send Params ---->|
     |                  |                  |                  |
     | Consult with Doctor ---------------------------------->|
     |                  |                  |                  |
     |                  |                  | Assist Doctor -->|
     |                  |                  |                  |
     |<---------------------------------- Treat Patient -----|
     |                  |                  |                  |
```

### 6.4 Class Diagram (Course Registration System)
**Question:** Draw a class diagram for Course Registration System as described below. Course Registration System has entities such as Course, Student, Instructor, Registration, Department, and Grade. Courses are abstract entities with attributes like CourseID, CourseName, and CourseDescription, along with methods to AddCourse() and RemoveCourse(). Students register for courses and can also drop courses. Instructors assign courses to students and can unassign them as needed. Registrations facilitate the process of students registering and unregistering for courses. Departments manage courses, adding and removing them from their curriculum. Grades are assigned to students, linking students to their performance in courses.

**Answer:**
```
+-------------------+     +-----------------------+     +-------------------+
|   Department      |     | Course <<abstract>>   |     |   Instructor      |
+-------------------+     +-----------------------+     +-------------------+
|                   |     | - CourseID : String   |     |                   |
|                   |     | - CourseName : String |     |                   |
+-------------------+     | - CourseDesc : String |     +-------------------+
| + addCourse()     |     +-----------------------+     | + assignCourse()  |
| + removeCourse()  |     | + AddCourse()         |     | + unassignCourse()|
+--------+----------+     | + RemoveCourse()      |     +--------+----------+
         | 1              +-----------+-----------+              | 1
         | Manages              *     |                Teaches   |
         +----------------------------+<-------------------------+
                                      |
                                      |
+-------------------+     +-----------+-----------+     +-------------------+
|     Student       |     |   Registration        |     |     Grade         |
+-------------------+     +-----------------------+     +-------------------+
|                   |     |                       |     | - letterGrade     |
+-------------------+     +-----------------------+     +-------------------+
| + registerFor()   |     | + facilitateReg()     |     | + assignTo()      |
| + dropCourse()    |     | + facilitateUnreg()   |     |                   |
+--------+----------+     +-----------------------+     +--------+----------+
         |                                                       |
         +-------------------------------------------------------+

Relationships:
  Department   1 ---- * Course       (Manages)
  Instructor   1 ---- * Course       (Teaches)
  Student      1 ---- * Registration (Makes)
  Registration * ---- 1 Course       (For)
  Grade        * ---- 1 Student      (Belongs to)
  Grade        * ---- 1 Course       (Earned in)
```

### 6.5 Use Case Diagram: University Examination System (2025)
**Question 6(i):** In university examination system a paper setter (who is teacher) sets the question. The question is reviewed by a reviewer who is Head of the Department (who is a teacher) and final question is set. Examiner (who is a teacher) takes the examination of students. Copies are evaluated by teachers and marks are uploaded. Finally the result is published and students can see the results. Draw a use case diagram of it.

**Answer:**
```
+-----------------------------------------------------------+
|               University Examination System               |
|                                                           |
|    (Sets Question)                  (Reviews Question)    |
|  +-----------------+               +-----------------+    |
|  |                 |<--------------|                 |    |
|  +-----------------+               +-----------------+    |
|           ^                                 ^             |
|           |                                 |             |
|                                                           |
|    (Takes Exam)                     (Evaluates Copies)    |
|  +-----------------+               +-----------------+    |
|  |                 |               |                 |    |
|  +-----------------+               +-----------------+    |
|           ^                                 ^             |
|           |                                 |             |
|                                                           |
|    (Views Result)                   (Uploads Marks)       |
|  +-----------------+               +-----------------+    |
|  |                 |               |                 |    |
|  +-----------------+               +-----------------+    |
|           ^                                 ^             |
|           |                                 |             |
+-----------------------------------------------------------+
            |                                 |
         Student                           Teacher
                                     (Paper Setter/HOD/Examiner)
```

### 6.6 Sequence Diagram: Mental Counselling Centre (2025)
**Question 6(ii):** In a Mental Counselling centre for consultation a patient needs to take online appointment from a portal. Portal checks the availability of Doctor and gives an appointment upon payment. With valid appointment a Patient approaches to doctor's cabin. Nurse associated with the Doctor check the appointment and records several health parameters of the patients. Patient consults with the doctor and Nurse assists. Doctor treats the patient. Draw UML sequence diagram for it.

**Answer:**
```
  Patient              Portal               Doctor               Nurse
     |                    |                    |                    |
     | Request Appt.      |                    |                    |
     |------------------->|                    |                    |
     |                    | Check Availability |                    |
     |                    |------------------->|                    |
     |                    |<-------------------|                    |
     |                    |                    |                    |
     |<-------------------| (Request Payment)  |                    |
     |                    |                    |                    |
     | Make Payment       |                    |                    |
     |------------------->|                    |                    |
     |                    | Confirm Appt.      |                    |
     |<-------------------|                    |                    |
     |                    |                    |                    |
     | Approach Cabin ------------------------>|                    |
     |                    |                    |                    |
     |                    |                    | Check Appt.        |
     |                    |                    |------------------->|
     |                    |                    |                    |
     |                    |                    | Record Parameters  |
     |                    |                    |<-------------------|
     |                    |                    |                    |
     | Consult Doctor --------------------------------------------->|
     |                    |                    |                    |
     |                    |                    |<-- Assist ---------|
     |                    |                    |                    |
     |<---------------------------------- Treat Patient             |
     |                    |                    |                    |
```

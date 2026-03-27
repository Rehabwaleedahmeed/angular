# Lab1

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

# 📘 Angular Assignment Answers

## 1️⃣ الفرق بين SPA و MPA

### 🔹 SPA (Single Page Application)

* التطبيق بيشتغل في صفحة واحدة فقط
* التنقل بيكون بدون إعادة تحميل الصفحة
* Angular بيستخدمه
* أسرع في التفاعل (User Experience أفضل)
* البيانات بتتحدث باستخدام JavaScript و APIs

**أمثلة:** Gmail, Facebook

---

### 🔹 MPA (Multi Page Application)

* كل صفحة لها HTML منفصلة
* كل تنقل بيعمل Reload كامل للصفحة
* أبطأ نسبيًا
* يعتمد على السيرفر بشكل أكبر

**أمثلة:** مواقع الأخبار، المواقع التقليدية

---

## 2️⃣ MVC vs MVVM في Angular

### 🔹 MVC (Model - View - Controller)

* Model: البيانات
* View: العرض (UI)
* Controller: منطق التحكم بين الاثنين

👉 Angular **مش MVC بشكل مباشر** لكنه قريب منه

---

### 🔹 MVVM (Model - View - ViewModel) — المستخدم في Angular

* **Model** → البيانات (Interface / Service)
* **View** → HTML
* **ViewModel** → Component (يربط البيانات بالـ UI)

👉 Angular بيستخدم **Component + Data Binding**
وده بيخليه أقرب لـ **MVVM**

---

## 3️⃣ أدوار ملفات الـ Component الأربعة

كل Component في Angular بيتكون من 4 ملفات:

### 🔹 1. `.ts` (TypeScript)

* يحتوي على Logic
* البيانات (Variables)
* Functions
* Model binding

---

### 🔹 2. `.html`

* يمثل الـ UI (View)
* فيه Angular syntax زي:

  * `{{ }}` (Interpolation)
  * `[ ]` (Property Binding)

---

### 🔹 3. `.css` أو `.scss`

* Styling خاص بالـ Component
* بيأثر على هذا الـ Component فقط (Encapsulation)


### 🔹 4. `.spec.ts`

* خاص بالـ Testing


## 4️⃣ Mechanical Logic of Interpolation

Interpolation في Angular:

```html
{{ variable }}
```

### 🔹 كيف تعمل؟

1. Angular بيقرأ القيمة من الـ Component (TypeScript)
2. يحطها داخل HTML
3. أي تغيير في القيمة → يتم تحديث الـ UI تلقائيًا (Change Detection)

## 🎯 خلاصة

* SPA = صفحة واحدة بدون reload
* MVVM = Angular Architecture
* Component = (TS + HTML + CSS + Test)
* Interpolation = عرض البيانات من TS إلى HTML


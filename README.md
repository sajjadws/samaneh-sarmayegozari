npm run build-miz

git rm --cached public/css/miz.min.css
git rm --cached public/css/style.min.css
git rm -r --cached .

username: "superadmin",
password: "admin1234",
مستندات ساختار پروژه (Project Structure)
این پروژه با استفاده از Next.js و بر اساس معماری ماژولار طراحی و پیاده‌سازی شده است. ساختار پروژه با هدف تفکیک مسئولیت‌ها، استفاده مجدد از کامپوننت‌ها و سهولت توسعه و نگهداری سازمان‌دهی شده است.
۱. ماژول‌های پروژه (Modules)
ماژول‌های اصلی پروژه در مسیر زیر قرار دارند:
app/(modules)/(panel)/
این بخش شامل ماژول‌های زیر است:
Dashboard
Reports
Tickets 
…
احراز هویت (Authentication)
مسیر:
app/(modules)/auth/
این بخش شامل صفحات و امکانات مربوط به ورود و احراز هویت کاربران است.
۲. کامپوننت‌های پروژه (Components)
کامپوننت‌های پروژه در دو دسته اصلی سازمان‌دهی شده‌اند:
۲.۱. کامپوننت‌های رابط کاربری
 Miz (UI Components)
این کامپوننت‌ها بر اساس کامپوننت‌های Shadcn UI و با استفاده از قالب Miz توسعه داده شده‌اند و قابلیت استفاده مجدد در بخش‌های مختلف پروژه را دارند.
مسیر:
miz/themes/react/components/
فهرست کامپوننت‌ها:
Avatar
Badge
Bubble
Button
Calendar
Card
Chart
Checkbox
Collapsible
Combobox
Data Table
Delete Modal
Dialog
Dropdown Menu
Empty
Field
Input
Input Group
Label
Message
Modal
Page Header
Page Loader
Pagination
Persian Date Picker
Pie Chart
Progress
Public Loader
Radio Group
Select
Separator
Slider
Spinner
Submit Button
Switch
Table
Tabs
Textarea
Toast
۲.۲. کامپوننت‌های اختصاصی و سراسری پروژه (Global Components)
این کامپوننت‌ها به‌صورت اختصاصی برای پروژه توسعه داده شده‌اند و در بخش‌های مختلف برنامه قابل استفاده هستند.
الف) کامپوننت‌های (Layout Components)
Main Layout
Header
Sidebar
ب) کامپوننت‌های مشترک (Shared Components)
Empty Alert
Filter
Pagination
Row Number
Search Table
ساختار کامپوننت ها: 
components/
├── config/
│   └── main-layout/
│       └── sidebar.js
│
├── layouts/
│   ├── components/
│   │   ├── header/
│   │   └── sidebar/
│   │
│   └── main-layout.jsx
│
├── empty-alert.jsx
├── filter.jsx
├── pagination.jsx
├── row-number.jsx
└── search-table.jsx

۴. فایل‌های عمومی پروژه (Public)
پوشه public برای نگهداری فایل‌های عمومی و منابع مورد استفاده در رابط کاربری در نظر گرفته شده است.
مسیر:
public/
محتویات این پوشه:
CSS: فایل‌های استایل عمومی
Fonts: فونت‌های مورد استفاده در پروژه
Images: تصاویر پروژه
Media: فایل‌های رسانه‌ای
Sass: فایل‌های استایل با فرمت Sass

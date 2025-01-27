// script.js  
const products = [  
    {  
        name: 'جراب هاتف',  
        price: '50 ريال',  
        image: 'https://via.placeholder.com/100',  
        category: 'إلكترونيات'  
    },  
    {  
        name: 'قميص متاح',  
        price: '100 ريال',  
        image: 'https://via.placeholder.com/100',  
        category: 'ملابس'  
    },  
    {  
        name: 'كرسي مكتب',  
        price: '250 ريال',  
        image: 'https://via.placeholder.com/100',  
        category: 'أثاث'  
    }  
];  

const productList = document.getElementById('product-list');  

products.forEach(product => {  
    const productElement = document.createElement('div');  
    productElement.classList.add('product');  
    productElement.innerHTML = `  
        <img src="${product.image}" alt="${product.name}">  
        <div>  
            <h2>${product.name}</h2>  
            <p>السعر: ${product.price}</p>  
        </div>  
    `;  
    productList.appendChild(productElement);  
});
// script.js  
const products = [  
    {  
        name: 'جراب هاتف',  
        price: '50 ريال',  
        image: 'https://via.placeholder.com/100',  
        category: 'إلكترونيات'  
    },  
    {  
        name: 'قميص متاح',  
        price: '100 ريال',  
        image: 'https://via.placeholder.com/100',  
        category: 'ملابس'  
    },  
    {  
        name: 'كرسي مكتب',  
        price: '250 ريال',  
        image: 'https://via.placeholder.com/100',  
        category: 'أثاث'  
    }  
];  

const productList = document.getElementById('product-list');  
const editForm = document.getElementById('edit-form');  
const productNameInput = document.getElementById('product-name');  
const productPriceInput = document.getElementById('product-price');  
const productImageInput = document.getElementById('product-image');  
const saveButton = document.getElementById('save-button');  
let currentProductIndex = null;  

// عرض المنتجات  
function displayProducts() {  
    productList.innerHTML += '<h2>قائمة المنتجات</h2>'; // إضافة عنوان للقائمة  
    products.forEach((product, index) => {  
        const productElement = document.createElement('div');  
        productElement.classList.add('product');  
        productElement.innerHTML = `  
            <img src="${product.image}" alt="${product.name}">  
            <div>  
                <h2>${product.name}</h2>  
                <p>السعر: ${product.price}</p>  
                <button onclick="editProduct(${index})">تعديل</button>  
            </div>  
        `;  
        productList.appendChild(productElement);  
    });  
}  

// وظيفة تعديل المنتج  
function editProduct(index) {  
    currentProductIndex = index;  
    const product = products[index];  
    productNameInput.value = product.name;  
    productPriceInput.value = product.price;  
    productImageInput.value = product.image;  
    editForm.style.display = 'block';  
}  

// حفظ التغييرات  
saveButton.addEventListener('click', () => {  
    if (currentProductIndex !== null) {  
        products[currentProductIndex].name = productNameInput.value;  
        products[currentProductIndex].price = productPriceInput.value;  
        products[currentProductIndex].image = productImageInput.value;  
        editForm.style.display = 'none';  
        productList.innerHTML = ''; // مسح قائمة المنتجات  
        displayProducts(); // إعادة عرض المنتجات  
    }  
});  

// عرض المنتجات عند التحميل  
displayProducts();
// script.js  
let products = [];  
let currentProductIndex = null;  
const sections = new Set(); // لتخزين الأقسام المضافة  
const productList = document.getElementById('product-list');  
const editForm = document.getElementById('edit-form');  
const productNameInput = document.getElementById('product-name');  
const productPriceInput = document.getElementById('product-price');  
const productImageInput = document.getElementById('product-image');  
const saveButton = document.getElementById('save-button');  
const newProductNameInput = document.getElementById('new-product-name');  
const newProductPriceInput = document.getElementById('new-product-price');  
const newProductImageInput = document.getElementById('new-product-image');  
const addButton = document.getElementById('add-button');  
const availabilityContainer = document.getElementById('availability-container');  

// إضافة قسم جديد  
function addSection(sectionName) {  
    sections.add(sectionName);  
    updateSectionList();  
}  

// تحديث قائمة الأقسام  
function updateSectionList() {  
    const sectionList = document.getElementById('section-list');  
    sectionList.innerHTML = '';  
    sections.forEach(section => {  
        const li = document.createElement('li');  
        li.innerHTML = `<button onclick="removeSection('${section}')">${section} (حذف)</button>`;  
        sectionList.appendChild(li);  
    });  
}  

// حذف قسم  
function removeSection(sectionName) {  
    sections.delete(sectionName);  
    updateSectionList();  
}  

// عرض المنتجات  
function displayProducts() {  
    productList.innerHTML += '<h2>قائمة المنتجات</h2>'; // إضافة عنوان للقائمة  
    products.forEach((product, index) => {  
        const productElement = document.createElement('div');  
        productElement.classList.add('product');  
        const availability = product.available ? 'متاح' : 'غير متاح';  
        productElement.innerHTML = `  
            <img src="${product.image}" alt="${product.name}">  
            <div>  
                <h2>${product.name}</h2>  
                <p>السعر: ${product.price}</p>  
                <p>حالة العرض: ${availability}</p>  
                <button onclick="editProduct(${index})">تعديل</button>  
                <button onclick="deleteProduct(${index})">حذف</button>  
            </div>  
        `;  
        productList.appendChild(productElement);  
    });  
}  

// وظيفة تعديل المنتج  
function editProduct(index) {  
    currentProductIndex = index;  
    const product = products[index];  
    productNameInput.value = product.name;  
    productPriceInput.value = product.price;  
    productImageInput.value = product.image;  
    editForm.style.display = 'block';  
}  

// حذف منتج  
function deleteProduct(index) {  
    products.splice(index, 1);  
    productList.innerHTML = ''; // مسح قائمة المنتجات  
    displayProducts(); // إعادة عرض المنتجات  
}  

// حفظ التغييرات  
saveButton.addEventListener('click', () => {  
    if (currentProductIndex !== null) {  
        products[currentProductIndex].name = productNameInput.value;  
        products[currentProductIndex].price = productPriceInput.value;  
        products[currentProductIndex].image = productImageInput.value;  
        editForm.style.display = 'none';  
        productList.innerHTML = ''; // مسح قائمة المنتجات  
        displayProducts(); // إعادة عرض المنتجات  
    }  
});  

// إضافة منتج جديد  
addButton.addEventListener('click', () => {  
    const newProduct = {  
        name: newProductNameInput.value,  
        price: newProductPriceInput.value,  
        image: newProductImageInput.value,  
        available: true // المنتج يكون متاحٌ عند الإضافة  
    };  
    products.push(newProduct);  
    newProductNameInput.value = '';  
    newProductPriceInput.value = '';  
    newProductImageInput.value = '';  
    productList.innerHTML = ''; // مسح قائمة المنتجات  
    displayProducts(); // إعادة عرض المنتجات  
});  

// عرض المنتجات عند التحميل  
displayProducts();
// script.js  
let products = [];  
let currentProductIndex = null;  
const sections = new Set();   
const productList = document.getElementById('product-list');  
const editForm = document.getElementById('edit-form');  
const productNameInput = document.getElementById('product-name');  
const productPriceInput = document.getElementById('product-price');  
const productImageInput = document.getElementById('product-image');  
const saveButton = document.getElementById('save-button');  
const newProductNameInput = document.getElementById('new-product-name');  
const newProductPriceInput = document.getElementById('new-product-price');  
const newProductImageInput = document.getElementById('new-product-image');  
const addButton = document.getElementById('add-button');  
const currentPasswordInput = document.getElementById('current-password');  
const newPasswordInput = document.getElementById('new-password');  
const changePasswordButton = document.getElementById('change-password-button');  

let adminPassword = 'admin123'; // كلمة المرور الافتراضية  

// إضافة قسم جديد  
function addSection(sectionName) {  
    sections.add(sectionName);  
    updateSectionList();  
}  

// تحديث قائمة الأقسام  
function updateSectionList() {  
    const sectionList = document.getElementById('section-list');  
    sectionList.innerHTML = '';  
    sections.forEach(section => {  
        const li = document.createElement('li');  
        li.innerHTML = `<button onclick="removeSection('${section}')">${section} (حذف)</button>`;  
        sectionList.appendChild(li);  
    });  
}  

// حذف قسم  
function removeSection(sectionName) {  
    sections.delete(sectionName);  
    updateSectionList();  
}  

// عرض المنتجات  
function displayProducts() {  
    productList.innerHTML += '<h2>قائمة المنتجات</h2>';   
    products.forEach((product, index) => {  
        const productElement = document.createElement('div');  
        productElement.classList.add('product');  
        const availability = product.available ? 'متاح' : 'غير متاح';  
        productElement.innerHTML = `  
            <img src="${product.image}" alt="${product.name}">  
            <div>  
                <h2>${product.name}</h2>  
                <p>السعر: ${product.price}</p>  
                <p>حالة العرض: ${availability}</p>  
                <button onclick="editProduct(${index})">تعديل</button>  
                <button onclick="deleteProduct(${index})">حذف</button>  
            </div>  
        `;  
        productList.appendChild(productElement);  
    });  
}  

// وظيفة تعديل المنتج  
function editProduct(index) {  
    currentProductIndex = index;  
    const product = products[index];  
    productNameInput.value = product.name;  
    productPriceInput.value = product.price;  
    productImageInput.value = product.image;  
    editForm.style.display = 'block';  
}  

// حذف منتج  
function deleteProduct(index) {  
    products.splice(index, 1);  
    productList.innerHTML = '';   
    displayProducts();   
}  

// حفظ التغييرات  
saveButton.addEventListener('click', () => {  
    if (currentProductIndex !== null) {  
        products[currentProductIndex].name = productNameInput.value;  
        products[currentProductIndex].price = productPriceInput.value;  
        products[currentProductIndex].image = productImageInput.value;  
        editForm.style.display = 'none';  
        productList.innerHTML = '';   
        displayProducts();   
    }  
});  

// إضافة منتج جديد  
addButton.addEventListener('click', () => {  
    const newProduct = {  
        name: newProductNameInput.value,  
        price: newProductPriceInput.value,  
        image: newProductImageInput.value,  
        available: true   
    };  
    products.push(newProduct);  
    newProductNameInput.value = '';  
    newProductPriceInput.value = '';  
    newProductImageInput.value = '';  
    productList.innerHTML = '';   
    displayProducts();   
});  

// تغيير كلمة المرور  
changePasswordButton.addEventListener('click', () => {  
    const currentPassword = currentPasswordInput.value;  
    const newPassword = newPasswordInput.value;  

    if (currentPassword === adminPassword) {  
        adminPassword = newPassword; // تغيير كلمة المرور  
        alert('تم تغيير كلمة المرور بنجاح!');  
        currentPasswordInput.value = '';  
        newPasswordInput.value = '';  
    } else {  
        alert('كلمة المرور الحالية غير صحيحة!');  
    }  
});  

// عرض المنتجات عند التحميل  
displayProducts();
// script.js  

let products = [];  
let currentProductIndex = null;  
const sections = new Set();   
const users = {}; // لتخزين معلومات المستخدمين  
let currentUser = null; // المستخدم الحالي  
const mainContent = document.getElementById('main-content');  
const productList = document.getElementById('product-list');  

// عناصر DOM  
const registrationMessage = document.getElementById('registration-message');  
const verificationMessage = document.getElementById('verification-message');  
const loginMessage = document.getElementById('login-message');  

// التسجيل  
document.getElementById('register-button').addEventListener('click', () => {  
    const phone = document.getElementById('user-phone').value;  
    const password = document.getElementById('user-password').value;  

    if (phone && password) {  
        if (users[phone]) {  
            registrationMessage.textContent = 'رقم الهاتف مسجل بالفعل. يرجى تسجيل الدخول.';  
        } else {  
            const verificationCode = Math.floor(1000 + Math.random() * 9000); // توليد رمز تحقق  
            users[phone] = { password, verified: false, verificationCode };  
            console.log(`رمز التحقق للمستخدم ${phone}: ${verificationCode}`); // يمكنك استبداله بإرسال SMS  
            registrationMessage.textContent = 'تم إرسال رمز التحقق إلى رقمك. يرجى التحقق.';  
            document.getElementById('register-form').style.display = 'none';  
            document.getElementById('verification-form').style.display = 'block';  
        }  
    } else {  
        registrationMessage.textContent = 'يرجى ملء كافة الحقول.';  
    }  
});  

// التحقق من رمز التحقق  
document.getElementById('verify-button').addEventListener('click', () => {  
    const phone = document.getElementById('user-phone').value;  
    const verificationCode = document.getElementById('verification-code').value;  

    if (users[phone] && users[phone].verificationCode.toString() === verificationCode) {  
        users[phone].verified = true;  
        verificationMessage.textContent = 'تم التحقق بنجاح! يمكنك الآن تسجيل الدخول.';  
        document.getElementById('verification-form').style.display = 'none';  
        document.getElementById('login-form').style.display = 'block';  
    } else {  
        verificationMessage.textContent = 'رمز التحقق غير صحيح.';  
    }  
});  

// تسجيل الدخول  
document.getElementById('login-button').addEventListener('click', () => {  
    const phone = document.getElementById('login-phone').value;  
    const password = document.getElementById('login-password').value;  

    if (users[phone] && users[phone].password === password) {  
        if (users[phone].verified) {  
            currentUser = phone; // المستخدم الحالي  
            loginMessage.textContent = 'مرحبًا بك!';  
            document.getElementById('login-form').style.display = 'none';  
            productList.style.display = 'block';  
            loadProductFeatures(); // تحميل ميزات المنتجات  
        } else {  
            loginMessage.textContent = 'يرجى التحقق من رقم الهاتف قبل تسجيل الدخول.';  
        }  
    } else {  
        loginMessage.textContent = 'رقم الهاتف أو كلمة المرور غير صحيحة.';  
    }  
});  

// تحميل ميزات المنتجات  
function loadProductFeatures() {  
    // هنا يمكنك إضافة جميع الميزات الخاصة بإدارة المنتجات كما تم توضيحه سابقًا  
    displayProducts(); // عرض المنتجات  
}  

let adminPassword = 'admin123';   

// إضافة الأقسام والميزات الأخرى هنا...  

// عرض المنتجات  
function displayProducts() {  
    // تنفيذ عرض المنتجات كما تم شرحه سابقًا...  
}  

// وظائف أخرى  
// مثل تعديل المنتج، حذف المنتج، إضافة منتج، تغيير كلمة المرور كما تم ذكره سابقاً...
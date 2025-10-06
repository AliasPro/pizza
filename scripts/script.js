// Изменение кода html + меняем текст в заголовке
// document.getElementsByTagName('h1')[0].innerHTML = "Самая крутая пицца ждет <span>только в нашем ресторане</span>";
$('h1').html("Самая крутая пицца ждет <span>только в нашем ресторане</span>");

// ---------------------------------------------
// Изменение цвета заголовка, поиск по айди
// document.getElementById('products-title').style.color = '#000000';
$('#products-title').css('color', '#000000');

// ---------------------------------------------
// Изменение стилей всех кнопок, кроме последней
// let buttonElements = document.getElementsByClassName('btn');
// for (let i = 0; i < buttonElements.length; i++) {
//     // Если текст на кнопке Оформить заказ, то прерываем итерацию, можно проверку осуществлять как угодно исходя из задачи
//     if (buttonElements[i].innerText === 'Оформить заказ') {
//         continue;
//     }
//     buttonElements[i].style.backgroundColor = 'transparent';
//     buttonElements[i].style.border = '1px solid rgb(255,175,24)';
//     buttonElements[i].style.color = 'rgb(255,175,24)';
// } 
// --------
// Ниже - как это реализовано через jQuery
$('.btn:not(#create-order)').css({
    backgroundColor: 'transparent',
    border: '1px solid rgb(255,175,24)',
    color: 'rgb(255,175,24)',
})

// -------------------------------------
// Изменение плэйсхолдера для ввода имени
// document.getElementById('product-input').placeholder = 'Имя';
$('#product-input').attr('placeholder', 'Имя');

// --------------------------------------
// Сделать динамическую дату в конце, где указан год, Права защищены. Для этого в коде обернуть год в span
// document.querySelector('.rights span').innerText = (new Date()).getFullYear();
$('.rights span').text((new Date()).getFullYear());

// -------------------------------------
// Найти продукты и поменять текст для внутренних элементов. Добавить звездочки четным эл-там
// let products = document.getElementsByClassName('product');
// for (let i = 0; i < products.length; i++) {
//     // проверка на четность индекса, т.к. индексы с нуля, проверка на четность будет наоборот - делим с остатком и он будет 1
//     if (i % 2 === 1) {
//         products[i].children[1].innerText += '*';
//     }
// }

let products = $('.product');
for (let i = 0; i < products.length; i++) {
    let productTitle = products.eq(i).find('.product-title');
    productTitle.text(productTitle.text().replace(/(Кури[а-я]+)(.+)/gi, '$2 из индейки'));
    // проверка на четность индекса, т.к. индексы с нуля, проверка на четность будет наоборот - делим с остатком и он будет 1
    if (i % 2 === 1) {
        let element = products.eq(i).children().eq(1);
        element.text(element.text() + '*');
    }
}

// ------------------------------------------------------
// при нажатии на кнопку - делаем плавный скрол к продуктам
// document.getElementById('choose-pizza').onclick = function () {
//     document.getElementsByClassName('products')[0].scrollIntoView({ behavior: "smooth" });
// }

$('#choose-pizza').click(function () {
    $('.products')[0].scrollIntoView({ behavior: "smooth" });
});

// --------------------------------------------------------------------------------
// при нажатии на кнопку В корзину - название товара размещается в форму заказа

// получаем все кнопки В корзину и далее обрабатываем их по циклу
// let productInput = document.getElementById('product-input');
// let addToCardButtons = document.getElementsByClassName('btn-add-to-cart');
// for (let i = 0; i < addToCardButtons.length; i++) {
//     // ищем у каждой карточки название заголовка. Переходим к родительскому, затем к соседнему предыдущему и еще раз к соседнему предыдущему
//     addToCardButtons[i].onclick = function (e) {
//         productInput.value = e.target.parentElement.previousElementSibling.previousElementSibling.innerText;
//         document.getElementsByClassName('order')[0].scrollIntoView({ behavior: "smooth" });
//     }
// } 

// jQuery:
let productInput = $('#product-input');
$('.btn-add-to-cart').click((e) => {
    productInput.val($(e.target).parents('.product').find('.product-title').text());
    $('.order')[0].scrollIntoView({ behavior: "smooth" });
});


// ------------------------------------------------
// Проверить, все ли поля в форме заполнены, если нет - выводим ошибку
// Обрабатываем клик по кнопке - Оформить заказ
// document.getElementById('create-order').onclick = function () {
//     if (!productInput.value) {
//         alert('Заполните пиццу');
//         return;
//     }
//     if (!document.getElementById('address-input').value) {
//         alert('Заполните адрес');
//         return;
//     }
//     if (!document.getElementById('phone-input').value) {
//         alert('Заполните телефон');
//         return;
//     }
//     alert('Спасибо за заказ');
// }

// $('#create-order').click(function () {
//     if (!productInput.val()) {
//         alert('Заполните пиццу');
//         return;
//     }
//     if (!$('#address-input').val()) {
//         alert('Заполните адрес');
//         return;
//     }
//     if (!$('#phone-input').val()) {
//         alert('Заполните телефон');
//         return;
//     }
//     alert('Спасибо за заказ');
// });


// Отладка кода + делаем по-другому исходя из новых знаний (удалили выше, чтобы попрактиковать)
$('#create-order').click(function () {
    console.log(1);
    let hasError = false; //флаг ошибки
    let adressInput = $('#address-input');
    let phoneInput = $('#phone-input');

    $('.order-input').css('border-color', 'rgb(119, 94, 49)'); // сбрасываем все стили рамок инпутов
    //  делаем валидацию
    if (!productInput.val().match(/^[А-Я][а-я]+\s*$/)) {
        productInput.css('border-color', 'red');
        hasError = true;
    }
    if (!adressInput.val().match(/^[а-яА-Я0-9\.\s]+$/)) {
        adressInput.css('border-color', 'red');
        hasError = true;

    }
    if (!phoneInput.val().match(/^\+7\s\(9\d{2}\)\s\d{3}-\d{2}-\d{2}/)) {
        phoneInput.css('border-color', 'red');
        hasError = true;
    }

    if (!hasError) { //если ошибок не было тогда делаем запрос на сервер
        $.ajax({
            method: 'POST',
            url: "http://testologia.ru/checkout",
            data: {
                product: productInput.val(),
                name: adressInput.val(),
                phone: phoneInput.val(),

            }
        })
            .done(function (msg) {
                if (msg.success) {
                    alert('Спасибо за заказ');
                } else {
                    alert('Что-то не так!');
                }
            })
    }

});

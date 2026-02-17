const { createApp } = Vue

createApp({
    data() {
        return {
            activeLocation: 0,
            showModal: false,
            isNavScrolled: false, // Отвечает за видимость стрелочки
            locations: [
                { 
                    title: 'Горсовет', address: 'Проспект Октября 81Б', 
                    subtitle: 'Главный штаб', timeInfo: 'Выдача с 26 мая.' 
                },
                { 
                    title: 'ТЦ «ДЕПО»', address: 'Вологодская 60', 
                    subtitle: 'Черниковка', timeInfo: 'Удобная парковка.' 
                },
                { 
                    title: 'ТРЦ Планета', address: 'Энтузиастов 20', 
                    subtitle: 'Корнер', timeInfo: 'На 1 этаже.' 
                }
            ]
        }
    },
    methods: {
        showRegistrationChoice() {
            this.showModal = true;
        },
        registerWeb() {
            this.showModal = false;
            alert("Регистрация на сайте...");
        },
        registerTg() {
            this.showModal = false;
            window.open("https://t.me/your_bot_name", "_blank"); 
        },
        // Функция проверки скролла в меню
        checkNavScroll(event) {
            // Если меню прокрутили вправо больше чем на 15 пикселей - прячем стрелочку
            if (event.target.scrollLeft > 15) {
                this.isNavScrolled = true;
            } else {
                this.isNavScrolled = false;
            }
        }
    }
}).mount('#app')
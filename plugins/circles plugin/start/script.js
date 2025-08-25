$( () => {
    $.ajax({
        url: "./data.json",
        method: "GET",
        dataType: "json",
        success: function (response) {
            const graduation = 10;

            response.forEach(element => {
                const filled = Math.round((element.filledPlaces / element.allPlaces) * graduation);

                const template = `
                    <div class="card">
                        <h2>${element.schoolName}</h2>
                        <div class="wrapper">
                            <div class="circle" data-circleconfig='{"color": "green", "graduation": ${graduation}, "fill":${filled}}'></div>
                        </div>
                        <div class="info">
                            <div>
                                <p>Filled</p>
                                <p>${element.filledPlaces}</p>
                            </div>
                            <div>
                                <p>Available</p>
                                <p>${element.allPlaces - element.filledPlaces}</p>
                            </div>
                        </div>
                    </div>
                `;

                $('.container').append(template);
            });

            // Инициализация кастомного плагина circle() после добавления элементов
            $('.circle').circle();
        },
        error: function (err) {
            console.error("Ошибка загрузки данных:", err);
        }
    });
});

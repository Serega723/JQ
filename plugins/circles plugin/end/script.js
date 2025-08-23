$(() => {

    $.ajax({
        type: "get",
        url: "./data.json",
        dataType: "json",
        success: function (response) {
            response.forEach(element => {
                let graduation = 10
                let filled = Math.round((element.filledPlaces / element.allPlaces) * graduation)
                console.log(graduation)
                console.log(filled)

                console.log(response)
                let template = `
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
                    `

            $('.container').append(template)
            })

            $('.circle').circle()
        }
    });

    

    
})
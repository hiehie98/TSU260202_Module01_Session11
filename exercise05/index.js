do{
    let weight = +prompt("Vui lòng nhập cân nặng (kg):");
    let height = +prompt("Vui lòng nhập chiều cao (m):");
    let BMI = weight/(height*height);

    if(BMI < 18.5){
        alert("Cân nặng thấp (gầy)");
    } else if(BMI >= 18.5 && BMI <= 24.9){
        alert("Bình thường");
    } else if(BMI >= 25){
        alert("Thừa cân");
    } else if(BMI >25 && BMI <= 29.9){
        alert("Tiền béo phì");
    } else if(BMI >= 30 && BMI <= 34.9){
        alert("Béo phì độ 1");
    } else if(BMI >= 35 && BMI <= 39.9){
        alert("Béo phì độ 2");
    } else if(BMI >= 40){
        alert("Béo phì độ 3");
    }
}while(true);
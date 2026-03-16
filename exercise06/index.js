do{
    let a = +prompt("Nhập vào số a");
    let b = +prompt("Nhập vào số b");
    let phepTinh = prompt("Nhập vào phép tính (+,-,*,/)");

    if (phepTinh === "+") {
        let tong = a + b;
        alert(`Kết quả của phép tính trên: ${a} + ${b} = ${tong}`);
    } else if(phepTinh === "-") {
        let hieu = a - b;
        alert(`Kết quả của phép tính trên: ${a} - ${b} = ${hieu}`);
    } else if(phepTinh === "*") {
        let tich = a * b;
        alert(`Kết quả của phép tính trên: ${a} * ${b} = ${tich}`);
    } else if(phepTinh === "/") {
        let thuong = a /b;
        alert(`Kết quả của phép tính trên: ${a} / ${b} = ${thuong}`);
    }

}while(true)
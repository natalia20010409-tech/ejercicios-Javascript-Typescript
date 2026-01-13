let rentAnual = "65000";
//let impositibo = 0 

if (rentAnual<10000) {
    
    let impositivo1 = rentAnual * 0.05; 
    console.log("Su impositivo es de:" , impositivo1); 
    //impositivo = 15

} else if ((rentAnual>= 10000 && rentAnual<= 200000 )) {

    let impositivo2 = rentAnual * 0.15; 
    console.log("Su impositivo es de:" , impositivo2); 

} else if ((rentAnual>= 20000 && rentAnual<=350000 )) {

    let impositivo3 = rentAnual * 0.20; 
    console.log("Su impositivo es de:" , impositivo3) 

} else if ((rentAnual>= 350000 && rentAnual<60000)) {
    let impositivo4 = rentAnual * 0.30; 
    console.log("Su impositivo es de:" , impositivo4)

}else if (rentAnual>=60000) {
        let impositivo5 = rentAnual * 0.45; 
        console.log("Su impositivo es de:" , impositivo5)
 
    }
else {
    console.log("no paga")
}

    


    


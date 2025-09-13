import { handleError } from "../../utils";

export const getTotalIncome = async (id) =>{
    const url = "http://localhost:3000/transaction/total-income";
    const res = await fetch(url , {
        method:"POST",
        headers : {
            'Content-Type' : "application/json",
            'authorization' : localStorage.getItem('token')
        },
        body : JSON.stringify({userid : id})
    })

    const result = await res.json();
    const {message , error, success , data} = result;

    if(success) {
        return data;
    }else if(error){
        const errorMessage = error?.details[0].message;
        handleError(errorMessage);
    }else if(!success){
        handleError(message);
    }

}

export const getTotalExpense = async (id) =>{
    const url = "http://localhost:3000/transaction/total-expense";
    const res = await fetch(url , {
        method:"POST",
        headers : {
            'Content-Type' : "application/json",
            'authorization' : localStorage.getItem('token')
        },
        body : JSON.stringify({userid : id})
    })

    const result = await res.json();
    const {message , error, success , data} = result;

    if(success) {
        return data;
    }else if(error){
        const errorMessage = error?.details[0].message;
        handleError(errorMessage);
    }else if(!success){
        handleError(message);
    }

}

export const fetchTransaction = async (id) => {
    const url = "http://localhost:3000/transaction/get-transaction";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify({
        userid: id,
      }),
    });

    const result = await response.json();

    if (result.success) {
        return result.data;
    } else {
      console.error("Failed to fetch transaction:", result.message);
    }
};
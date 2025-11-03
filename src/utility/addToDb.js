
export const getStoreApp=()=>{
    const storeAppStr=localStorage.getItem('installApp');
    if (storeAppStr){
        const storeAppData=JSON.parse(storeAppStr);
        return storeAppData
    }else{
        return []
    }
}

export const addToDb=id=>{
  
    const storeAppData=getStoreApp();
    if (storeAppData.includes(id)){
        alert("already exist")
    }else{
        storeAppData.push(id)
        const data=JSON.stringify(storeAppData)
        localStorage.setItem('installApp',data)
    }

}


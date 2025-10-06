const getStoredBook=()=>{
    // 1.চেক করবো যেই ডাটা store করতে ছাই,তা আগে থেকেই আছে কি না?
    const existStrData=localStorage.getItem('markedRead');
    // ২ যদি থাকে তাহলে তা number এ convert করে দিবে ,নাহলে খালি array return করবে।
    if(existStrData){
        const existData=JSON.parse(existStrData);
        return existData;
    }
    else{
        return [];
    }


}


const addToDB=(id)=>{
    // ৩। আগে থেকে ডাটা থাকলে তা / খালি [] নাও।
    const existData=getStoredBook();
    // ৪। যেই id-র data অ্যাড করতে চাও, তার id , existing data-র ইনফর্মেশন এ আছে কি না?
    // 5. থাকলে একটা alert মেসেজ দাও 
    // ৬। না থাকলে , নতুন ডাটা টা array te পুশ করে দাও, ডাটা কে stringify করে ফেল
    if(existData.includes(id)){
       alert("Data already exist!");
    }
    else{
        existData.push(id);
        const data=JSON.stringify(existData);
        localStorage.setItem('markedRead',data);

    }

}
export {addToDB,getStoredBook};
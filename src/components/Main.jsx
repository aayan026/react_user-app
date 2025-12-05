
import { useState } from "react"
import arr from "../data"
import UserList from "./MainComponents/UserList"
import AddForm from "./MainComponents/AddForm"

function Main() {
    const [userList, setUserList] = useState(arr)
    const [selectAction,setSelectAction]=useState("")
    const [changeId,setChangeId]=useState("")
    const [newName,setNewName]=useState("")

    const SelectAction=(e)=>{
        setSelectAction(e.target.value)
    }
    const handleChange=()=>{
         if (!newName) {
        alert("Yeni ad bos ola bilmez");
        return;
    }
        setUserList((arr)=>{
            let newArray=[...arr]
            let index=newArray.findIndex((item)=>item.id===parseInt(changeId))
            if (index === -1) {
                alert("User tapılmadı");
                return arr;
            }
            newArray[index].userName=newName
            return newArray
        })
    }
    return (
        <main>
           <label>
            <select onChange={SelectAction}name="select" >
               <option value="Add">Add User</option>
               <option value="Change">Change User info</option>
            </select>
           </label>
           {selectAction==='Add' &&(
                <AddForm setUserList={setUserList} userList={userList} />
           )}
           {selectAction==='Change' &&(
            <>
                <input type="text" name="id" placeholder="User id" onChange={(e)=>setChangeId(e.target.value)}/>
                <input type="text" name="newName" placeholder="New name" onChange={(e)=>setNewName(e.target.value)}/>  
                <button onClick={handleChange}>Change</button>
            </>
           )}
           
            <UserList setUserList={setUserList} userList={userList} />
        </main>
    )
}

export default Main 
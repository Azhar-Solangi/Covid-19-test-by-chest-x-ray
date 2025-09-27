import React, { useState } from "react";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import logimg from '../assests/images/Covid-19-TestingLogo.png'

const LoginPage = () => {
    const users = [
        { name: 'Azhar Solangi', email: 'azhar@gmail.com', password: 'Az123456' },
        { name: 'Sheeraz Ali', email: 'sheeraz@gmail.com', password: 'sheeraz123' },
        { name: 'Zeeshan Ali', email: 'sheeraz@gmail.com', password: 'sheeraz123' },
        { name: 'Jawad Ali', email: 'jawad@gmail.com', password: 'jawad123' },
    ];
    const [show, setShow] = useState(false);
    const [invalidemail, setInvalidemail] = useState(false);
    const handleSubmit = (event) => {
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;
        console.log(email, password);
        const user = users.find((item)=>item.email===email && item.password===password);
        if (user && user.password===password) {
            window.location.href = `/dashbord`;
            localStorage.setItem('user', true);
            localStorage.setItem('name', user.name);
            localStorage.setItem('tab', 1);
        }else{setInvalidemail(true);}
        
    }
    return (
        <div className="bg-gradient-to-tr from-[#FEFEFE] to-[#EFF4FB]" style={{ height: '100vh', }}>
            <div cclassName="flex justify-center items-center" style={{ height: 'fit-content', }}>
                <div className="flex-1"></div>
                <div className="flex-none text-center justify-center px-0 py-0">
                    <div className="flex justify-center"><img className="w-48 " src={logimg} alt="log" /></div>
                    <div className="flex justify-center mx-5">
                        <form className="p-3 px-5 w-full sm:w-96 drop-shadow bg-white rounded-[10px]" action="post" onSubmit={handleSubmit}>
                            <h1 className="py-3 text-2xl font-bold">Enter your account deatil</h1>
                        <p><input name="email" required className="outline-none rounded-[10px] p-3 w-full bg-[#EFF4FB]" type="email" /></p>
                        <p className="flex rounded-[10px] mt-3 pr-3 bg-[#EFF4FB]"><input name="password" required className="outline-none rounded-[10px] p-3 w-full bg-[#EFF4FB]" type={show?'text':"password"} /> <span onClick={()=>setShow(!show)} className="mt-4 cursor-pointer">{show?<FaEyeSlash />:<FaEye />}</span></p>
                        {invalidemail&&<p className="text-red-500 py-2">Email or password is Incorrect!</p>}
                        <button className="border rounded-[10px] p-3 mt-3 w-full font-bold  bg-yellow-200 hover:bg-yellow-500" type="submit">Submit</button>
                    </form>
                    </div>
                </div>
                <div className="flex-1"></div>
            </div>
        </div>
    )
};
export default LoginPage;
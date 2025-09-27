import React from "react";

const Dashboard = ({ records }) => {
    const overAll = records.length;
    const positive = records.filter(record => record.result === true).length;
    const negative = records.filter(record => record.result !== true).length;
    return (
        <div className="m-7 border bg-white">
            <h1 className="p-5">Hello {localStorage.getItem('name')}!</h1>
            <div className="flex justify-center py-5">
                <div className=" w-56 h-36 rounded-[10px] p-3 px-5 bg-sky-100 shadow">
                    <div className="rounded-full p-7 font-bold text-2xl bg-sky-200 text-center shadow-xl">
                        <p>OverAll</p>
                        <p>{overAll}</p>
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap gap-5 justify-center pb-5">
                <div className=" w-56 h-36 rounded-[10px] p-3 px-5 bg-red-100 shadow">
                    <div className="rounded-full p-7 font-bold text-2xl bg-red-200 text-center shadow-xl">
                        <p>Positive</p>
                        <p>{positive}</p>
                    </div>
                </div>
                <div className="w-56 h-36 rounded-[10px] p-3 px-5 bg-green-100 shadow">
                    <div className="rounded-full p-7 font-bold text-2xl bg-green-200 text-center shadow-xl">
                        <p>Nagative</p>
                        <p>{negative}</p>
                    </div>
                </div>
            </div>
        </div>
    )
};
export default Dashboard;
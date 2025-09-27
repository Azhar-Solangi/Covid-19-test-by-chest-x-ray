import React, { useState, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import DownloadIcon from '@mui/icons-material/Download';
import PdfReport from "../download";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { useNavigate } from "react-router-dom";

const NewTest = ({ records, setRecords }) => {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1; // Months start at 0!
    let dd = today.getDate();
    if (dd < 10) dd = '0' + dd;
    if (mm < 10) mm = '0' + mm;
    const date = dd + '/' + mm + '/' + yyyy;
    const [step, setStep] = useState(1);
    const [selectedFile, setSelectedFile] = useState(null);
    const [generating, setGenerating] = useState(false);
    const [model, setModel] = useState(null);
    const [nameError, setNameError] = useState('');
    const [ageError, setAgeError] = useState('');
    const [genderError, setGenderError] = useState('');
    const [newTest, setNewTest] = useState({ date });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewTest({ ...newTest, [name]: value })
    }
    const navigate = useNavigate();
    const saveNewTest = () => {
        setRecords([newTest, ...records]);
        navigate('/dashbord/records', {state:{newItem:true}});
        
    }
    const handleValidation = (action) => {
        let error = false;
        if (!newTest.name) {
            error = true;
            setNameError('Please enter the name');
        }
        if (!newTest.age) {
            error = true;
            setAgeError('Please enetr the age');
        }
        if (!newTest.gender) {
            error = true;
            setGenderError('Please select the gender');
        }

        if (!error) {
            saveNewTest();
            setStep(1);
            setNewTest({date});
        }
    }

    useEffect(() => {
        const load = async () => {
            try {
                setGenerating(true);
                const m = await tf.loadLayersModel("/model/model.json");
                setModel(m);
            } catch (err) {
                console.error("Error loading model:", err);
            } finally { setGenerating(false); }
        };
        load();
    }, []);
    const handleFile = (file) => {
        if (!model) {
            alert("Model not loaded yet!");
            return;
        }

        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = async () => {
            setGenerating(true);
            // Preprocess image
            const tensor = tf.browser
                .fromPixels(img)
                .resizeNearestNeighbor([224, 224])
                .toFloat()
                .div(255.0)
                .expandDims(0);

            // Prediction
            const prediction = model.predict(tensor);
            const data = await prediction.data();
            // Get the index of the highest probability
            const predictionIndex = data.indexOf(Math.max(...data));

            // Labels - ⚠️ Make sure this order matches your model training
            const labels = [false, true];
            const label = labels[predictionIndex];
            setNewTest({ ...newTest, result: label });
            setGenerating(false);
            setStep(2);

            // Cleanup tensor
            tf.dispose([tensor, prediction]);
        };
    };

    return (
        <div className="m-7">
            <h1 className="font-bold text-2xl text-center">Make a new Report</h1>
            {generating ? (<div className="text-center font-bold text-2xl">Loading...</div>
            ) : step === 1 ? (
                <div>
                    <div className="flex justify-center">
                        <div className="mt-10">
                            <label className="border p-5 px-10 cursor-pointer hover:bg-blue-200 hover:scale-120 " htmlFor="file">
                                <input onChange={(e) => handleFile(e.target.files[0])} className="w-0 h-0" id="file" accept="image/*" type="file" />
                                <span>upload an x-ray</span>
                            </label>
                        </div>
                    </div>
                </div>) : (<div className="flex">
                    <div className="flex-1"></div>
                    <div className="flex-none">
                        <p>Result: <span className={`font-bold ${newTest?.result ? 'text-red-500' : 'green-500'}`}>{newTest?.result ? 'Covid-19 Seen (Positive) 😞' : 'Not seen (Negative) 😊'}</span></p>
                        <input onChange={(e) => { handleChange(e); setNameError('') }} className="w-full mt-5 outline-none p-3 rounded-[10px]" type="text" name="name" id="" />
                        {nameError && <p className="text-red-500 font-bold">{nameError}</p>}
                        <input onChange={(e) => { handleChange(e); setAgeError('') }} className="w-full mt-5 outline-none p-3 rounded-[10px]" type="number" name="age" id="" />
                        {ageError && <p className="text-red-500 font-bold">{ageError}</p>}
                        <div className="flex gap-5 mt-5">
                            Gender:
                            <span>Male</span><input onChange={(e) => { handleChange(e); setGenderError('') }} value="male" type="radio" name="gender" id="" />
                            <span>Female</span><input onChange={(e) => { handleChange(e); setGenderError('') }} value="female" type="radio" name="gender" id="" />
                        </div>
                        {genderError && <p className="text-red-500 font-bold">{genderError}</p>}
                        <div className="flex justify-center gap-5 mt-5 border-t">
                            <button onClick={() => handleValidation('saveOnly')} className="p-3 border rounded-[10px]">Save Only</button>
                            <button onClick={() => handleValidation('')} className="p-3 border rounded-[10px]">
                                {(!newTest.name || !newTest.age || !newTest.gender) ? <>Fill require data</> :
                                    <PDFDownloadLink
                                        document={<PdfReport data={newTest} />}
                                        fileName={`covid19-test-report-${newTest.name}.pdf`}
                                        style={{
                                            padding: '5px 10px',
                                            backgroundColor: '#4f46e5',
                                            color: 'white',
                                            textDecoration: 'none',
                                            borderRadius: '5px',
                                        }}
                                    >
                                        {({ loading }) => (loading ? 'Generating PDF...' : <DownloadIcon />)}
                                    </PDFDownloadLink>}

                            </button>
                            <button onClick={() => { setNewTest({date}); setStep(1) }} className="p-3 border rounded-[10px]">Retest</button>
                        </div>
                    </div>
                    <div className="flex-1"></div>
                </div>)}
        </div>
    )
};
export default NewTest;
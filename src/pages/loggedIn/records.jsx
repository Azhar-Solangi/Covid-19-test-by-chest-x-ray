import React, { useEffect, useRef, useState } from "react";
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import PrintIcon from '@mui/icons-material/Print';
import DownloadIcon from '@mui/icons-material/Download';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { useReactToPrint } from 'react-to-print';
import PdfReport from "../download";
import ReportComponent from "../printReport";
import { useLocation } from "react-router-dom";

const Records = ({ records, setRecords }) => {
    const reportRefs = useRef();
    const [selectedReport, setSelectedReport] = useState(null);
    const [shouldPrint, setShouldPrint] = useState(false);
    const localtion = useLocation();
    const {newItem} = localtion.state||{}
    const handlePrint = useReactToPrint({
        content: () => reportRefs.current,
        documentTitle: selectedReport ? `${selectedReport.name}-report` : 'report',
        onAfterPrint: () => {
            setSelectedReport(null); // optional: clear after printing
            setShouldPrint(false);
        }
    });
    const handlePrintClick = (report) => {
        setSelectedReport(report);
        setShouldPrint(true);
    };

     useEffect(() => {
    if (selectedReport) {
      const timeout = setTimeout(() => {
        handlePrint();
      }, 100); // wait for render
      return () => clearTimeout(timeout);
    }
  }, [selectedReport]);
//   Delete record
  const removeReportByIndex = (indexToRemove) => {
  setRecords((prevReports) =>
    prevReports.filter((_, index) => index !== indexToRemove)
  );
};
    return (
        <div className="m-7 border bg-white py-5">
            <table className="mt-5 w-full">
                <thead className="border-b-2 font-bold uppercase"><tr><td className="ps-2">Name</td><td>age</td><td>result</td><td>gender</td><td>date</td><td>actions</td></tr></thead>
                {records.length>0?(
                <tbody>{records.map((item, index) => (
                <tr className={`border-b-4 border-white ${item.result ? 'bg-red-100' : 'bg-green-100'} ${newItem&&index===0&&'animate-bounce '}`}>
                    <td className="py-5 ps-2">{item.name}</td>
                    <td>{item.age}</td>
                    <td>{item.result ? 'Positive' : 'Nagative'}</td>
                    <td>{item.gender}</td>
                    <td>{item.date}</td>
                    <td className="flex py-5 gap-5">
                        {/* <span className="cursor-pointer hover:scale-110" >
                            {selectedReport && (
                                <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
                                    <ReportComponent ref={reportRefs} data={selectedReport} />
                                </div>)}
                            <span onClick={() => handlePrintClick(item)}><PrintIcon /></span></span> */}
                        <span className="cursor-pointer hover:scale-110">
                            <PDFDownloadLink
                                document={<PdfReport data={item} />}
                                fileName={`covid19-test-report-${item.name}.pdf`}
                                style={{
                                    padding: '5px 10px',
                                    backgroundColor: '#4f46e5',
                                    color: 'white',
                                    textDecoration: 'none',
                                    borderRadius: '5px',
                                }}
                            >
                                {({ loading }) => (loading ? 'Generating PDF...' : <DownloadIcon />)}
                            </PDFDownloadLink>
                            {/* <DownloadIcon/> */}
                        </span>
                        <span onClick={()=>removeReportByIndex(index)} className="cursor-pointer hover:scale-110"><DeleteForeverIcon /></span>
                    </td>
                </tr>))}</tbody>
            ):(
                <div className="text-center">No record found</div>
            )}
            </table>

        </div>
    )
};
export default Records;
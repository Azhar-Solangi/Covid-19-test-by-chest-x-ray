import React from 'react';

const ReportComponent = React.forwardRef(({ data }, ref) => {
      if (!data) return null;
  const { name, age, result, date,} = data;

  return (
    <div ref={ref} style={{
      padding: '40px',
      fontFamily: 'Arial',
      background: '#EFF4FB',
      width: '210mm',
      height: '297mm',
    }}>
      <h2 style={{ textAlign: 'center', color: '#0a4a83' }}>
        COVID-19 Test by Chest X-ray
      </h2>

      <div style={{ marginTop: '40px', fontSize: '16px' }}>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Age:</strong> {age}</p>
        <p><strong>Result:</strong> {result?'Positive':'Nagative'}</p>
        <p><strong>Date of Testing:</strong> {date}</p>
        <p><strong>Date of Printing:</strong> {new Date().toLocaleDateString()}</p>
        <p><strong>Tested By:</strong> SALU Khairpur Mirs</p>
        <p><strong>Printed By:</strong> {localStorage.getItem('name')}</p>
      </div>

      <p style={{
        marginTop: '80px',
        fontStyle: 'italic',
        color: '#666',
        fontSize: '14px',
        textAlign: 'center',
      }}>
        This is a computer-generated report. No signature is required.
      </p>
    </div>
  );
});

export default ReportComponent;

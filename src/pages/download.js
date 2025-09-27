// components/PdfReport.js
import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

// Create styles
const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 12, fontFamily: 'Helvetica' },
  title: { fontSize: 18, marginBottom: 20, textAlign: 'center', fontWeight: 'bold' },
  section: { marginBottom: 10 },
  label: { fontWeight: 'bold' },
  note: { marginTop: 20, fontSize: 10, color: 'gray', textAlign: 'center' },
});
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1; // Months start at 0!
    let dd = today.getDate();
    if (dd < 10) dd = '0' + dd;
    if (mm < 10) mm = '0' + mm;
    const date = dd + '/' + mm + '/' + yyyy;

// Component
const PdfReport = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>COVID-19 Test by Chest X-ray</Text>

      <View style={styles.section}>
        <Text><Text style={styles.label}>Name:</Text> {data.name}</Text>
        <Text><Text style={styles.label}>Age:</Text> {data.age}</Text>
        <Text><Text style={styles.label}>Result:</Text> {data.result?'Positive':'Nagative'}</Text>
        <Text><Text style={styles.label}>Gender:</Text> {data.gender}</Text>
        <Text><Text style={styles.label}>Date of Testing:</Text> {data.date}</Text>
        <Text><Text style={styles.label}>Date of Printing:</Text> {date}</Text>
        <Text><Text style={styles.label}>Tested By:</Text> SALU Khairpur Mirs</Text>
        <Text><Text style={styles.label}>Printed By:</Text> {localStorage.getItem('name')}</Text>
      </View>

      <Text style={styles.note}>
        This is a computer-generated report. No signature is required.
      </Text>
    </Page>
  </Document>
);

export default PdfReport;

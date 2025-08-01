// script.js

document.addEventListener('DOMContentLoaded', () => {
    const classSelect = document.getElementById('classSelect');
    const dataEntryForm = document.getElementById('dataEntryForm');
    const selectedClassDisplay = document.getElementById('selectedClassDisplay');
    const stdLabel = document.getElementById('stdLabel'); // Placeholder for STD in the input grid

    // Input fields for categories
    const scB = document.getElementById('scB');
    const scG = document.getElementById('scG');
    const stB = document.getElementById('stB');
    const stG = document.getElementById('stG');
    const vjntB = document.getElementById('vjntB');
    const vjntG = document.getElementById('vjntG');
    const sbcB = document.getElementById('sbcB');
    const sbcG = document.getElementById('sbcG');
    const obcB = document.getElementById('obcB');
    const obcG = document.getElementById('obcG');
    const nbcB = document.getElementById('nbcB');
    const nbcG = document.getElementById('nbcG');
    const totalBoys = document.getElementById('totalBoys');
    const totalGirls = document.getElementById('totalGirls');
    const classTotal = document.getElementById('classTotal');
    const singTeacher = document.getElementById('singTeacher');

    const saveDataButton = document.getElementById('saveDataButton');
    const exportCsvButton = document.getElementById('exportCsvButton');
    const outputTableBody = document.getElementById('outputTableBody');

    // Store data in a global object (or local storage)
    // For simplicity, we'll use a plain object in memory for now.
    // In a real application, you might use localStorage for persistence
    // or send data to a server.
    let schoolData = {};

    // Define all classes
    const classes = [
        "5 - A", "5 - B", "5 - C", "5 - D", "5 - E",
        "6 - A", "6 - B", "6 - C", "6 - D", "6 - E",
        "7 - A", "7 - B", "7 - C", "7 - D", "7 - E",
        "8 - A", "8 - B", "8 - C", "8 - D", "8 - E",
        "9 - A", "9 - B", "9 - C", "9 - D",
        "10 - A", "10 - B", "10 - C", "10 - D"
    ];

    // Function to populate the class dropdown
    function populateClassDropdown() {
        classes.forEach(cls => {
            const option = document.createElement('option');
            option.value = cls;
            option.textContent = cls;
            classSelect.appendChild(option);
        });
    }

    // Function to calculate totals
    function calculateTotals() {
        const boys = parseInt(scB.value) + parseInt(stB.value) + parseInt(vjntB.value) +
                     parseInt(sbcB.value) + parseInt(obcB.value) + parseInt(nbcB.value);
        const girls = parseInt(scG.value) + parseInt(stG.value) + parseInt(vjntG.value) +
                      parseInt(sbcG.value) + parseInt(obcG.value) + parseInt(nbcG.value);

        totalBoys.value = boys;
        totalGirls.value = girls;
        classTotal.value = boys + girls;
    }

    // Function to load data for a selected class
    function loadClassData(className) {
        if (schoolData[className]) {
            const data = schoolData[className];
            scB.value = data.scB;
            scG.value = data.scG;
            stB.value = data.stB;
            stG.value = data.stG;
            vjntB.value = data.vjntB;
            vjntG.value = data.vjntG;
            sbcB.value = data.sbcB;
            sbcG.value = data.sbcG;
            obcB.value = data.obcB;
            obcG.value = data.obcG;
            nbcB.value = data.nbcB;
            nbcG.value = data.nbcG;
            singTeacher.value = data.singTeacher;
            calculateTotals(); // Recalculate based on loaded data
        } else {
            // Reset fields if no data exists for the class
            scB.value = 0; scG.value = 0;
            stB.value = 0; stG.value = 0;
            vjntB.value = 0; vjntG.value = 0;
            sbcB.value = 0; sbcG.value = 0;
            obcB.value = 0; obcG.value = 0;
            nbcB.value = 0; nbcG.value = 0;
            singTeacher.value = '';
            calculateTotals(); // Reset totals too
        }
    }

    // Function to save data for the current class
    function saveCurrentClassData() {
        const currentClass = classSelect.value;
        if (!currentClass) {
            alert('Please select a class first!');
            return;
        }

        schoolData[currentClass] = {
            scB: parseInt(scB.value) || 0,
            scG: parseInt(scG.value) || 0,
            stB: parseInt(stB.value) || 0,
            stG: parseInt(stG.value) || 0,
            vjntB: parseInt(vjntB.value) || 0,
            vjntG: parseInt(vjntG.value) || 0,
            sbcB: parseInt(sbcB.value) || 0,
            sbcG: parseInt(sbcG.value) || 0,
            obcB: parseInt(obcB.value) || 0,
            obcG: parseInt(obcG.value) || 0,
            nbcB: parseInt(nbcB.value) || 0,
            nbcG: parseInt(nbcG.value) || 0,
            totalBoys: parseInt(totalBoys.value) || 0,
            totalGirls: parseInt(totalGirls.value) || 0,
            classTotal: parseInt(classTotal.value) || 0,
            singTeacher: singTeacher.value.trim()
        };
        alert(`Data for ${currentClass} saved successfully!`);
        updateOutputTable();
    }

    // Function to update the output table
    function updateOutputTable() {
        outputTableBody.innerHTML = ''; // Clear existing rows
        let schoolTotalSCB = 0, schoolTotalSCG = 0;
        let schoolTotalSTB = 0, schoolTotalSTG = 0;
        let schoolTotalVJNTB = 0, schoolTotalVJNTG = 0;
        let schoolTotalSBCB = 0, schoolTotalSBCG = 0;
        let schoolTotalOBCB = 0, schoolTotalOBCG = 0;
        let schoolTotalNBCB = 0, schoolTotalNBCG = 0;
        let schoolTotalBoys = 0, schoolTotalGirls = 0, schoolTotalStudent = 0;

        // Sort classes based on the predefined order
        const sortedClasses = classes.filter(cls => schoolData[cls]).sort((a, b) => {
            return classes.indexOf(a) - classes.indexOf(b);
        });

        sortedClasses.forEach(cls => {
            const data = schoolData[cls];
            const row = outputTableBody.insertRow();
            row.insertCell().textContent = cls;
            row.insertCell().textContent = data.scB;
            row.insertCell().textContent = data.scG;
            row.insertCell().textContent = data.stB;
            row.insertCell().textContent = data.stG;
            row.insertCell().textContent = data.vjntB;
            row.insertCell().textContent = data.vjntG;
            row.insertCell().textContent = data.sbcB;
            row.insertCell().textContent = data.sbcG;
            row.insertCell().textContent = data.obcB;
            row.insertCell().textContent = data.obcG;
            row.insertCell().textContent = data.nbcB;
            row.insertCell().textContent = data.nbcG;
            row.insertCell().textContent = data.totalBoys;
            row.insertCell().textContent = data.totalGirls;
            row.insertCell().textContent = data.classTotal;
            row.insertCell().textContent = data.singTeacher;

            // Add to school totals
            schoolTotalSCB += data.scB;
            schoolTotalSCG += data.scG;
            schoolTotalSTB += data.stB;
            schoolTotalSTG += data.stG;
            schoolTotalVJNTB += data.vjntB;
            schoolTotalVJNTG += data.vjntG;
            schoolTotalSBCB += data.sbcB;
            schoolTotalSBCG += data.sbcG;
            schoolTotalOBCB += data.obcB;
            schoolTotalOBCG += data.obcG;
            schoolTotalNBCB += data.nbcB;
            schoolTotalNBCG += data.nbcG;
            schoolTotalBoys += data.totalBoys;
            schoolTotalGirls += data.totalGirls;
            schoolTotalStudent += data.classTotal;
        });

        // Update school totals in the footer
        document.getElementById('totalSchoolSCB').textContent = schoolTotalSCB;
        document.getElementById('totalSchoolSCG').textContent = schoolTotalSCG;
        document.getElementById('totalSchoolSTB').textContent = schoolTotalSTB;
        document.getElementById('totalSchoolSTG').textContent = schoolTotalSTG;
        document.getElementById('totalSchoolVJNTB').textContent = schoolTotalVJNTB;
        document.getElementById('totalSchoolVJNTG').textContent = schoolTotalVJNTG;
        document.getElementById('totalSchoolSBCB').textContent = schoolTotalSBCB;
        document.getElementById('totalSchoolSBCG').textContent = schoolTotalSBCG;
        document.getElementById('totalSchoolOBCB').textContent = schoolTotalOBCB;
        document.getElementById('totalSchoolOBCG').textContent = schoolTotalOBCG;
        document.getElementById('totalSchoolNBCB').textContent = schoolTotalNBCB;
        document.getElementById('totalSchoolNBCG').textContent = schoolTotalNBCG;
        document.getElementById('totalSchoolBoys').textContent = schoolTotalBoys;
        document.getElementById('totalSchoolGirls').textContent = schoolTotalGirls;
        document.getElementById('totalSchoolStudent').textContent = schoolTotalStudent;

        // Show/hide export button
        if (Object.keys(schoolData).length > 0) {
            exportCsvButton.style.display = 'block';
        } else {
            exportCsvButton.style.display = 'none';
        }
    }

    // Function to export data as CSV
    function exportToCsv() {
        let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // Add BOM for proper UTF-8 handling in Excel

        // Header row based on your Excel file
        const headerTop = "श्री शिवाजी हायस्कूल व कनिष्ठ महाविद्यालय नवापूर ता. नवापूर जि. नंदुरबार ,,,,,,,,,,,,,,,,\n" +
                          "दि.,31.07.2025 ची विद्यार्थी संख्या ,,,,,,,,,,,,,,,,\n";
        const headerMain = "STD,SC,SC,ST,ST,VJ/NT,VJ/NT,SBC,SBC,OBC,OBC,NBC,NBC,Total Boys,Total Girls,Class Total,Sing.\n";
        const headerSub = ",B,G,B,G,B,G,B,G,B,G,B,G,,,,\n";

        csvContent += headerTop + headerMain + headerSub;

        // Add class data rows
        const sortedClasses = classes.filter(cls => schoolData[cls]).sort((a, b) => {
            return classes.indexOf(a) - classes.indexOf(b);
        });

        sortedClasses.forEach(cls => {
            const data = schoolData[cls];
            const row = [
                `"${cls}"`, // Quote class name to handle potential spaces or special chars
                data.scB, data.scG,
                data.stB, data.stG,
                data.vjntB, data.vjntG,
                data.sbcB, data.sbcG,
                data.obcB, data.obcG,
                data.nbcB, data.nbcG,
                data.totalBoys, data.totalGirls,
                data.classTotal,
                `"${data.singTeacher}"` // Quote teacher name
            ].join(',');
            csvContent += row + "\n";
        });

        // Add empty rows for spacing if needed (as per your Excel, a few empty rows before total)
        csvContent += ",,,,,,,,,,,,,,,,\n"; // One empty row similar to your example

        // Add total row
        const schoolTotalSCB = parseInt(document.getElementById('totalSchoolSCB').textContent);
        const schoolTotalSCG = parseInt(document.getElementById('totalSchoolSCG').textContent);
        const schoolTotalSTB = parseInt(document.getElementById('totalSchoolSTB').textContent);
        const schoolTotalSTG = parseInt(document.getElementById('totalSchoolSTG').textContent);
        const schoolTotalVJNTB = parseInt(document.getElementById('totalSchoolVJNTB').textContent);
        const schoolTotalVJNTG = parseInt(document.getElementById('totalSchoolVJNTG').textContent);
        const schoolTotalSBCB = parseInt(document.getElementById('totalSchoolSBCB').textContent);
        const schoolTotalSBCG = parseInt(document.getElementById('totalSchoolSBCG').textContent);
        const schoolTotalOBCB = parseInt(document.getElementById('totalSchoolOBCB').textContent);
        const schoolTotalOBCG = parseInt(document.getElementById('totalSchoolOBCG').textContent);
        const schoolTotalNBCB = parseInt(document.getElementById('totalSchoolNBCB').textContent);
        const schoolTotalNBCG = parseInt(document.getElementById('totalSchoolNBCG').textContent);
        const schoolTotalBoys = parseInt(document.getElementById('totalSchoolBoys').textContent);
        const schoolTotalGirls = parseInt(document.getElementById('totalSchoolGirls').textContent);
        const schoolTotalStudent = parseInt(document.getElementById('totalSchoolStudent').textContent);


        const totalRow = [
            "एकूण शालेय पट",
            schoolTotalSCB, schoolTotalSCG,
            schoolTotalSTB, schoolTotalSTG,
            schoolTotalVJNTB, schoolTotalVJNTG,
            schoolTotalSBCB, schoolTotalSBCG,
            schoolTotalOBCB, schoolTotalOBCG,
            schoolTotalNBCB, schoolTotalNBCG,
            schoolTotalBoys, schoolTotalGirls,
            schoolTotalStudent,
            "" // Empty for Sing. in total row
        ].join(',');
        csvContent += totalRow + "\n";


        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', 'School_Student_Strength_Report.csv');
        document.body.appendChild(link); // Required for Firefox
        link.click();
        document.body.removeChild(link); // Clean up
    }

    // Event Listeners

    // Populate dropdown on page load
    populateClassDropdown();

    // Handle class selection change
    classSelect.addEventListener('change', () => {
        const selectedClass = classSelect.value;
        if (selectedClass) {
            selectedClassDisplay.textContent = selectedClass;
            stdLabel.textContent = selectedClass; // Update the label in the input grid
            dataEntryForm.style.display = 'block';
            loadClassData(selectedClass); // Load existing data for the selected class
        } else {
            dataEntryForm.style.display = 'none';
        }
    });

    // Recalculate totals whenever input fields change
    const inputFields = [scB, scG, stB, stG, vjntB, vjntG, sbcB, sbcG, obcB, obcG, nbcB, nbcG];
    inputFields.forEach(input => {
        input.addEventListener('input', calculateTotals);
    });

    // Save data when the button is clicked
    saveDataButton.addEventListener('click', saveCurrentClassData);

    // Export to CSV when the button is clicked
    exportCsvButton.addEventListener('click', exportToCsv);

    // Initial update of the table (will be empty if no data)
    updateOutputTable();
});
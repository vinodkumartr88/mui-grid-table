import React, { useState } from 'react';
import { DataGridPro } from '@mui/x-data-grid-pro';
import { Button } from '@mui/material';
import Papa from 'papaparse';

const headers = [
  'id','name','price','brand','availability','imageUrl',
  ...Array.from({length: 70}, (_, i) => `extra${i+1}`)
];

const columns = headers.map((header, idx) => {
  if (header === 'imageUrl') {
    return {
      field: header,
      headerName: header,
      width: 130,
      renderCell: (params) => (
        params.value ? <img src={params.value} alt="img" style={{width:40, height:40, objectFit:'cover'}} /> : null
      ),
    };
  }
  return {
    field: header,
    headerName: header,
    width: 130,
  };
});

function TableWithUpload() {
  const [rows, setRows] = useState([]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        // Always generate a unique internal id for DataGridPro
        setRows(results.data.map((row, idx) => ({ ...row, _gridId: `${Date.now()}_${idx}` })));
      },
    });
  };

  return (
    <div style={{ height: 600, width: '100%' }}>
      <input
        type="file"
        accept=".csv"
        style={{ marginBottom: 16 }}
        onChange={handleFileUpload}
      />
      <DataGridPro
        rows={rows}
        columns={columns}
        getRowId={(row) => row._gridId}
        disableSelectionOnClick
        experimentalFeatures={{ columnReordering: true }}
        autoHeight={false}
        rowBuffer={10}
      />
    </div>
  );
}

export default TableWithUpload;

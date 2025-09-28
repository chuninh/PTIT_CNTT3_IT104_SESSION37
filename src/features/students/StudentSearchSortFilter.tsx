import React, { useState } from "react";
import { TextField, Button, MenuItem, Select, InputLabel, FormControl } from "@mui/material";

interface Props {
  search: string;                          
  gradeFilter: string;                     
  sortBy: 'name' | 'age';                
  sortDir: 'asc' | 'desc';                
  onSearchChange: (s: string) => void;     
  onGradeChange: (g: string) => void;      
  onSortChange: (by: 'name' | 'age', dir: 'asc' | 'desc') => void;
  onClear: () => void;
}


const StudentSearchSortFilter: React.FC<Props> = ({ onSearch, onFilterGrade, onSort, onReset }) => {
  const [keyword, setKeyword] = useState("");
  const [grade, setGrade] = useState("all");
  const [sort, setSort] = useState("name-asc");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value);
    onSearch(e.target.value);
  };

  const handleGradeChange = (e: any) => {
    setGrade(e.target.value);
    onFilterGrade(e.target.value);
  };

  const handleSortChange = (e: any) => {
    setSort(e.target.value);
    onSort(e.target.value);
  };

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px", alignItems: "center" }}>
      {/* Search */}
      <TextField
        label="Tìm theo tên"
        variant="outlined"
        size="small"
        value={keyword}
        onChange={handleSearchChange}
        style={{ flex: 1 }}
      />

      {/* Filter Grade */}
      <FormControl size="small" style={{ minWidth: 120 }}>
        <InputLabel>Lọc lớp</InputLabel>
        <Select value={grade} label="Lọc lớp" onChange={handleGradeChange}>
          <MenuItem value="all">Tất cả</MenuItem>
          <MenuItem value="10A1">10A1</MenuItem>
          <MenuItem value="10A2">10A2</MenuItem>
          <MenuItem value="11B1">11B1</MenuItem>
          <MenuItem value="12A7">12A7</MenuItem>
        </Select>
      </FormControl>

      {/* Sort */}
      <FormControl size="small" style={{ minWidth: 160 }}>
        <InputLabel>Sắp xếp</InputLabel>
        <Select value={sort} label="Sắp xếp" onChange={handleSortChange}>
          <MenuItem value="name-asc">Name A → Z</MenuItem>
          <MenuItem value="name-desc">Name Z → A</MenuItem>
          <MenuItem value="age-asc">Age ↑</MenuItem>
          <MenuItem value="age-desc">Age ↓</MenuItem>
        </Select>
      </FormControl>

      <Button variant="outlined" color="primary" onClick={onReset}>
        CLEAR
      </Button>
    </div>
  );
};

export default StudentSearchSortFilter;

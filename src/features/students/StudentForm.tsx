import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import type { Student } from "./types";

interface Props {
  open: boolean;
  initial?: Partial<Student>;
  onClose: () => void;
  onSubmit: (data: Student) => void;
}

const StudentForm: React.FC<Props> = ({ open, initial, onClose, onSubmit }) => {
  const [form, setForm] = useState<Student>({
    id: "",
    name: "",
    age: 0,
    grade: "",
  });

  useEffect(() => {
    if (initial) {
      setForm({
        id: initial.id || "",
        name: initial.name || "",
        age: initial.age || 0,
        grade: initial.grade || "",
      });
    } else {
      setForm({ id: "", name: "", age: 0, grade: "" });
    }
  }, [initial]);

  const handleChange = (field: keyof Student, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.name.trim()) {
      alert("Tên không được để trống!");
      return;
    }
    if (form.age < 6) {
      alert("Tuổi phải ≥ 6");
      return;
    }
    onSubmit(form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{form.id ? "Sửa học sinh" : "Thêm học sinh"}</DialogTitle>
      <DialogContent className="flex flex-col gap-4 mt-2">
        <TextField
          label="Tên"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          fullWidth
        />
        <TextField
          label="Tuổi"
          type="number"
          value={form.age}
          onChange={(e) => handleChange("age", parseInt(e.target.value))}
          fullWidth
        />
        <TextField
          label="Lớp"
          value={form.grade}
          onChange={(e) => handleChange("grade", e.target.value)}
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Hủy</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Lưu
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StudentForm;
